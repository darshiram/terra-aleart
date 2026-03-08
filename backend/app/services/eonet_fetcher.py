import httpx
from datetime import datetime, timezone
from app.config import settings

# Map EONET category IDs to our disaster types
EONET_CATEGORY_MAP = {
    "wildfires": "wildfire",
    "severeStorms": "storm",
    "floods": "flood",
    "volcanoes": "volcano",
    "earthquakes": "earthquake",
    "landslides": "landslide",
    "seaLakeIce": "flood",
    "tempExtremes": "storm",
    "waterColor": "flood",
    "drought": "storm",
    "snow": "storm",
    "dustHaze": "storm",
    "manmade": "wildfire",
}

def classify_eonet_severity(event: dict) -> str:
    """Classify severity based on EONET event data."""
    categories = [c.get("id", "") for c in event.get("categories", [])]
    # Volcanoes and severe storms get high severity by default
    if "volcanoes" in categories:
        return "critical"
    if "severeStorms" in categories:
        return "high"
    if "wildfires" in categories:
        return "high"
    if "floods" in categories:
        return "medium"
    return "medium"

def get_eonet_type(event: dict) -> str:
    categories = event.get("categories", [])
    if categories:
        cat_id = categories[0].get("id", "")
        return EONET_CATEGORY_MAP.get(cat_id, "storm")
    return "storm"

async def fetch_eonet_events() -> list[dict]:
    """Fetch global disaster events from NASA EONET API v3."""
    events = []
    try:
        async with httpx.AsyncClient(timeout=30) as client:
            resp = await client.get(settings.NASA_EONET_URL, params={"status": "open", "limit": 100})
            resp.raise_for_status()
            data = resp.json()
        
        for eonet_event in data.get("events", []):
            geometries = eonet_event.get("geometry", [])
            if not geometries:
                continue
            
            # Use the latest geometry point
            latest_geo = geometries[-1]
            coords = latest_geo.get("coordinates", [0, 0])
            
            if not coords or len(coords) < 2:
                continue
            
            # Parse timestamp
            date_str = latest_geo.get("date", "")
            try:
                ts = datetime.fromisoformat(date_str.replace("Z", "+00:00"))
            except (ValueError, AttributeError):
                ts = datetime.now(timezone.utc)
            
            disaster_type = get_eonet_type(eonet_event)
            title = eonet_event.get("title", "Unknown Event")
            
            # Build region from title
            region = "Global"
            if "," in title:
                parts = title.split(",")
                region = parts[-1].strip()
            
            categories = [c.get("title", "") for c in eonet_event.get("categories", [])]
            sources = [s.get("url", "") for s in eonet_event.get("sources", [])]
            
            event = {
                "type": disaster_type,
                "title": title,
                "description": f"NASA EONET Event. Categories: {', '.join(categories)}.",
                "severity": classify_eonet_severity(eonet_event),
                "location": {
                    "type": "Point",
                    "coordinates": [coords[0], coords[1]]
                },
                "timestamp": ts.isoformat(),
                "active": True,
                "source": "eonet",
                "source_id": f"eonet_{eonet_event.get('id', '')}",
                "region": region,
                "magnitude": None,
                "metadata": {
                    "categories": categories,
                    "sources": sources,
                    "eonet_id": eonet_event.get("id", ""),
                    "geometry_count": len(geometries),
                }
            }
            events.append(event)
    except Exception as e:
        print(f"[EONET] Error fetching events: {e}")
    
    return events
