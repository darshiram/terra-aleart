import asyncio
import json
import random
from datetime import datetime

# Forward reference or late import if needed
# We'll pass the manager instance to this function to avoid circular imports

def generate_initial_disasters(count=50):
    disaster_types = ["earthquake", "flood", "storm", "wildfire"]
    events = []
    for _ in range(count):
        dtype = random.choice(disaster_types)
        severity = random.choice(["low", "medium", "high", "critical"])
        lng = random.uniform(-180, 180)
        lat = random.uniform(-90, 90)
        
        event = {
            "id": f"mock_{random.randint(1000, 99999)}",
            "type": dtype,
            "title": f"Simulated {dtype.capitalize()}",
            "severity": severity,
            "location": {
                "type": "Point",
                "coordinates": [lng, lat]
            },
            "timestamp": datetime.utcnow().isoformat() + "Z",
            "active": True,
            "metadata": {}
        }
        events.append(event)
    return events


async def generate_mock_disasters_stream(manager):
    disaster_types = ["earthquake", "flood", "storm", "wildfire"]
    try:
        while True:
            await asyncio.sleep(random.uniform(3, 8)) # Event every 3-8 seconds
            
            dtype = random.choice(disaster_types)
            severity = random.choice(["low", "medium", "high", "critical"])
            lng = random.uniform(-180, 180)
            lat = random.uniform(-90, 90)
            
            event = {
                "id": f"mock_stream_{random.randint(100000, 999999)}",
                "type": dtype,
                "title": f"Live {dtype.capitalize()} Alert",
                "severity": severity,
                "location": {
                    "type": "Point",
                    "coordinates": [lng, lat]
                },
                "timestamp": datetime.utcnow().isoformat() + "Z",
                "active": True,
                "metadata": {}
            }
            
            if dtype == "earthquake":
                event["metadata"]["magnitude"] = round(random.uniform(3.0, 9.0), 1)
                
            await manager.broadcast(json.dumps(event))
    except asyncio.CancelledError:
        print("Mock generator stopped.")
