import httpx
from datetime import datetime, timezone
from app.config import settings

def classify_earthquake_severity(magnitude: float) -> str:
    if magnitude >= 7.0:
        return "critical"
    elif magnitude >= 5.0:
        return "high"
    elif magnitude >= 3.0:
        return "medium"
    return "low"

def get_region_from_place(place: str) -> str:
    if not place:
        return "Unknown"
    parts = place.split(", ")
    return parts[-1] if len(parts) > 1 else place

async def fetch_usgs_earthquakes() -> list[dict]:
    """Fetch real-time earthquake data from USGS GeoJSON feed."""
    events = []
    try:
        async with httpx.AsyncClient(timeout=30) as client:
            resp = await client.get(settings.USGS_EARTHQUAKE_URL)
            resp.raise_for_status()
            data = resp.json()
        
        for feature in data.get("features", []):
            props = feature.get("properties", {})
            geom = feature.get("geometry", {})
            coords = geom.get("coordinates", [0, 0, 0])
            
            mag = props.get("mag") or 0
            place = props.get("place", "Unknown Location")
            timestamp_ms = props.get("time", 0)
            
            event = {
                "type": "earthquake",
                "title": f"M{mag} - {place}",
                "description": f"Magnitude {mag} earthquake. Depth: {coords[2]:.1f}km. {props.get('type', 'earthquake')}.",
                "severity": classify_earthquake_severity(mag),
                "location": {
                    "type": "Point",
                    "coordinates": [coords[0], coords[1]]
                },
                "timestamp": datetime.fromtimestamp(timestamp_ms / 1000, tz=timezone.utc).isoformat(),
                "active": True,
                "source": "usgs",
                "source_id": f"usgs_{feature.get('id', '')}",
                "region": get_region_from_place(place),
                "magnitude": mag,
                "metadata": {
                    "magnitude": mag,
                    "depth": coords[2] if len(coords) > 2 else None,
                    "place": place,
                    "tsunami": props.get("tsunami", 0),
                    "felt": props.get("felt"),
                    "alert": props.get("alert"),
                    "url": props.get("url", ""),
                }
            }
            events.append(event)
    except Exception as e:
        print(f"[USGS] Error fetching earthquake data: {e}")
    
    return events
