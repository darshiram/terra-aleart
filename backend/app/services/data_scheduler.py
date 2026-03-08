import asyncio
import json
from datetime import datetime, timezone
from app.database import get_database
from app.services.usgs_fetcher import fetch_usgs_earthquakes
from app.services.eonet_fetcher import fetch_eonet_events
from app.services.gdelt_fetcher import fetch_gdelt_road_accidents
from app.config import settings


async def upsert_events(events: list[dict], manager) -> list[dict]:
    """Upsert events into MongoDB, return only newly inserted events."""
    if not events:
        return []
    
    db = await get_database()
    collection = db["disasters"]
    new_events = []
    
    for event in events:
        source_id = event.get("source_id")
        if not source_id:
            continue
        
        # Try to find existing event
        existing = await collection.find_one({"source_id": source_id})
        
        if existing is None:
            # Insert new event
            event["_id"] = source_id
            try:
                await collection.insert_one(event)
                new_events.append(event)
            except Exception:
                pass  # Duplicate key error, skip
        else:
            # Update existing event
            await collection.update_one(
                {"source_id": source_id},
                {"$set": {
                    "active": event.get("active", True),
                    "timestamp": event.get("timestamp"),
                    "metadata": event.get("metadata", {}),
                }}
            )
    
    return new_events


async def broadcast_new_events(new_events: list[dict], manager):
    """Broadcast new events to all WebSocket clients."""
    for event in new_events:
        # Convert _id to id for JSON serialization
        ws_event = {**event}
        if "_id" in ws_event:
            ws_event["id"] = ws_event.pop("_id")
        try:
            await manager.broadcast(json.dumps(ws_event, default=str))
        except Exception as e:
            print(f"[Scheduler] Broadcast error: {e}")


async def fetch_and_store_usgs(manager):
    """Fetch USGS earthquakes and store."""
    while True:
        try:
            events = await fetch_usgs_earthquakes()
            new = await upsert_events(events, manager)
            if new:
                print(f"[Scheduler] USGS: {len(new)} new earthquakes")
                await broadcast_new_events(new, manager)
        except Exception as e:
            print(f"[Scheduler] USGS cycle error: {e}")
        await asyncio.sleep(settings.USGS_FETCH_INTERVAL)


async def fetch_and_store_eonet(manager):
    """Fetch NASA EONET events and store."""
    while True:
        try:
            events = await fetch_eonet_events()
            new = await upsert_events(events, manager)
            if new:
                print(f"[Scheduler] EONET: {len(new)} new events")
                await broadcast_new_events(new, manager)
        except Exception as e:
            print(f"[Scheduler] EONET cycle error: {e}")
        await asyncio.sleep(settings.EONET_FETCH_INTERVAL)


async def fetch_and_store_gdelt(manager):
    """Fetch GDELT road accidents and store."""
    while True:
        try:
            events = await fetch_gdelt_road_accidents()
            new = await upsert_events(events, manager)
            if new:
                print(f"[Scheduler] GDELT: {len(new)} new road accidents")
                await broadcast_new_events(new, manager)
        except Exception as e:
            print(f"[Scheduler] GDELT cycle error: {e}")
        await asyncio.sleep(settings.GDELT_FETCH_INTERVAL)


async def start_all_fetchers(manager):
    """Start all data fetcher tasks concurrently."""
    print("[Scheduler] Starting all data fetchers...")
    tasks = [
        asyncio.create_task(fetch_and_store_usgs(manager)),
        asyncio.create_task(fetch_and_store_eonet(manager)),
        asyncio.create_task(fetch_and_store_gdelt(manager)),
    ]
    return tasks
