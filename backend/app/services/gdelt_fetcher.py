import httpx
import asyncio
import hashlib
from datetime import datetime, timezone
from app.config import settings

_last_request_time = 0

async def fetch_gdelt_road_accidents() -> list[dict]:
    """Fetch road accident articles from GDELT Project API."""
    global _last_request_time
    
    # Enforce minimum 10-second delay between requests
    import time
    now = time.time()
    elapsed = now - _last_request_time
    if elapsed < settings.GDELT_MIN_DELAY:
        await asyncio.sleep(settings.GDELT_MIN_DELAY - elapsed)
    
    events = []
    try:
        async with httpx.AsyncClient(timeout=30) as client:
            resp = await client.get(settings.GDELT_ROAD_ACCIDENT_URL)
            _last_request_time = time.time()
            resp.raise_for_status()
            data = resp.json()
        
        articles = data.get("articles", [])
        
        for article in articles:
            # GDELT articles don't always have coordinates
            # Try to extract from available fields
            title = article.get("title", "Road Accident Report")
            url = article.get("url", "")
            seendate = article.get("seendate", "")
            source_country = article.get("sourcecountry", "Unknown")
            domain = article.get("domain", "")
            language = article.get("language", "")
            
            # Generate a unique source_id from the URL
            url_hash = hashlib.md5(url.encode()).hexdigest()[:12]
            
            # Parse timestamp from seendate (format: 20240115T120000Z typically)
            try:
                if seendate:
                    ts = datetime.strptime(seendate[:15], "%Y%m%dT%H%M%S").replace(tzinfo=timezone.utc)
                else:
                    ts = datetime.now(timezone.utc)
            except (ValueError, IndexError):
                ts = datetime.now(timezone.utc)
            
            # GDELT articles may not have geo data, we'll assign approximate coords
            # based on source country or skip if we can't place them
            lat, lng = _estimate_location(source_country)
            
            if lat is None:
                continue
            
            event = {
                "type": "road_accident",
                "title": title[:200] if title else "Road Accident",
                "description": f"Road accident reported by {domain}. Source: {source_country}.",
                "severity": "medium",
                "location": {
                    "type": "Point",
                    "coordinates": [lng, lat]
                },
                "timestamp": ts.isoformat(),
                "active": True,
                "source": "gdelt",
                "source_id": f"gdelt_{url_hash}",
                "region": source_country,
                "magnitude": None,
                "metadata": {
                    "url": url,
                    "domain": domain,
                    "language": language,
                    "source_country": source_country,
                }
            }
            events.append(event)
    except Exception as e:
        print(f"[GDELT] Error fetching road accident data: {e}")
    
    return events


def _estimate_location(country: str) -> tuple:
    """Rough country centroid for GDELT articles that lack coordinates."""
    COUNTRY_COORDS = {
        "United States": (39.8, -98.6), "United Kingdom": (55.4, -3.4),
        "India": (20.6, 78.9), "China": (35.9, 104.2),
        "Australia": (-25.3, 133.8), "Brazil": (-14.2, -51.9),
        "Canada": (56.1, -106.3), "Germany": (51.2, 10.5),
        "France": (46.6, 2.2), "Japan": (36.2, 138.3),
        "Russia": (61.5, 105.3), "Mexico": (23.6, -102.6),
        "South Africa": (-30.6, 22.9), "Nigeria": (9.1, 8.7),
        "Indonesia": (-0.8, 113.9), "Pakistan": (30.4, 69.3),
        "Bangladesh": (23.7, 90.4), "Turkey": (39.9, 32.9),
        "Italy": (41.9, 12.6), "Spain": (40.5, -3.7),
        "Kenya": (-0.02, 37.9), "Egypt": (26.8, 30.8),
        "Thailand": (15.9, 100.9), "Vietnam": (14.1, 108.3),
        "Philippines": (12.9, 121.8), "Colombia": (4.6, -74.3),
        "Argentina": (-38.4, -63.6), "Peru": (-9.2, -75.0),
        "Malaysia": (4.2, 101.9), "South Korea": (35.9, 127.8),
        "Iran": (32.4, 53.7), "Iraq": (33.2, 43.7),
        "Saudi Arabia": (23.9, 45.1), "Afghanistan": (33.9, 67.7),
        "Poland": (51.9, 19.1), "Ukraine": (48.4, 31.2),
        "Romania": (45.9, 25.0), "Netherlands": (52.1, 5.3),
        "Belgium": (50.5, 4.5), "Sweden": (60.1, 18.6),
        "Switzerland": (46.8, 8.2), "Austria": (47.5, 14.6),
        "Israel": (31.0, 34.9), "Chile": (-35.7, -71.5),
        "New Zealand": (-40.9, 174.9), "Singapore": (1.35, 103.8),
        "Sri Lanka": (7.87, 80.8), "Nepal": (28.4, 84.1),
        "Myanmar": (21.9, 95.9), "Tanzania": (-6.4, 34.9),
        "Ethiopia": (9.1, 40.5), "Ghana": (7.9, -1.0),
    }
    return COUNTRY_COORDS.get(country, (None, None))
