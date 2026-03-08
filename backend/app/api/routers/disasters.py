from fastapi import APIRouter, WebSocket, WebSocketDisconnect, Query
from typing import Optional
from datetime import datetime, timezone, timedelta
from app.database import get_database

router = APIRouter()

# Store active websocket connections
class ConnectionManager:
    def __init__(self):
        self.active_connections: list[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)

    async def broadcast(self, message: str):
        disconnected = []
        for connection in self.active_connections:
            try:
                await connection.send_text(message)
            except Exception:
                disconnected.append(connection)
        for conn in disconnected:
            self.disconnect(conn)

manager = ConnectionManager()


@router.get("/")
async def get_disasters(
    type: Optional[str] = Query(None, description="Filter by disaster type"),
    severity: Optional[str] = Query(None, description="Filter by severity"),
    source: Optional[str] = Query(None, description="Filter by source API"),
    date_from: Optional[str] = Query(None, description="Filter from date (ISO format)"),
    date_to: Optional[str] = Query(None, description="Filter to date (ISO format)"),
    min_magnitude: Optional[float] = Query(None, description="Minimum magnitude"),
    region: Optional[str] = Query(None, description="Filter by region"),
    search: Optional[str] = Query(None, description="Search in title/description"),
    limit: int = Query(500, ge=1, le=2000),
    skip: int = Query(0, ge=0),
):
    """Get disasters with optional filters."""
    db = await get_database()
    collection = db["disasters"]
    
    query = {}
    
    if type:
        types = type.split(",")
        query["type"] = {"$in": types} if len(types) > 1 else types[0]
    
    if severity:
        severities = severity.split(",")
        query["severity"] = {"$in": severities} if len(severities) > 1 else severities[0]
    
    if source:
        query["source"] = source
    
    if min_magnitude is not None:
        query["magnitude"] = {"$gte": min_magnitude}
    
    if region:
        query["region"] = {"$regex": region, "$options": "i"}
    
    if search:
        query["$or"] = [
            {"title": {"$regex": search, "$options": "i"}},
            {"description": {"$regex": search, "$options": "i"}},
        ]
    
    if date_from or date_to:
        date_query = {}
        if date_from:
            date_query["$gte"] = date_from
        if date_to:
            date_query["$lte"] = date_to
        query["timestamp"] = date_query
    
    cursor = collection.find(query).sort("timestamp", -1).skip(skip).limit(limit)
    disasters = []
    async for doc in cursor:
        doc["id"] = str(doc.pop("_id", ""))
        disasters.append(doc)
    
    return {"status": "success", "data": disasters, "count": len(disasters)}


@router.get("/search")
async def search_disasters(
    q: str = Query(..., description="Search query"),
    limit: int = Query(50, ge=1, le=200),
):
    """Search disasters by text."""
    db = await get_database()
    collection = db["disasters"]
    
    query = {
        "$or": [
            {"title": {"$regex": q, "$options": "i"}},
            {"description": {"$regex": q, "$options": "i"}},
            {"region": {"$regex": q, "$options": "i"}},
        ]
    }
    
    cursor = collection.find(query).sort("timestamp", -1).limit(limit)
    results = []
    async for doc in cursor:
        doc["id"] = str(doc.pop("_id", ""))
        results.append(doc)
    
    return {"status": "success", "data": results}


@router.get("/analytics/summary")
async def get_analytics_summary():
    """Get aggregated analytics data for the dashboard."""
    db = await get_database()
    collection = db["disasters"]
    
    now = datetime.now(timezone.utc)
    last_24h = (now - timedelta(hours=24)).isoformat()
    
    # Count by type
    type_pipeline = [
        {"$group": {"_id": "$type", "count": {"$sum": 1}}}
    ]
    type_counts = {}
    async for doc in collection.aggregate(type_pipeline):
        type_counts[doc["_id"]] = doc["count"]
    
    # Count by severity
    severity_pipeline = [
        {"$group": {"_id": "$severity", "count": {"$sum": 1}}}
    ]
    severity_counts = {}
    async for doc in collection.aggregate(severity_pipeline):
        severity_counts[doc["_id"]] = doc["count"]
    
    # Count by region (top 10)
    region_pipeline = [
        {"$match": {"region": {"$ne": None}}},
        {"$group": {"_id": "$region", "count": {"$sum": 1}}},
        {"$sort": {"count": -1}},
        {"$limit": 10}
    ]
    region_counts = {}
    async for doc in collection.aggregate(region_pipeline):
        region_counts[doc["_id"]] = doc["count"]
    
    # Last 24h events timeline (hourly buckets) - simplified
    last24h_pipeline = [
        {"$match": {"timestamp": {"$gte": last_24h}}},
        {"$group": {"_id": "$type", "count": {"$sum": 1}}}
    ]
    last24h_counts = {}
    async for doc in collection.aggregate(last24h_pipeline):
        last24h_counts[doc["_id"]] = doc["count"]
    
    # Total counts
    total = await collection.count_documents({})
    active = await collection.count_documents({"active": True})
    last_24h_total = await collection.count_documents({"timestamp": {"$gte": last_24h}})
    
    # Count by source
    source_pipeline = [
        {"$group": {"_id": "$source", "count": {"$sum": 1}}}
    ]
    source_counts = {}
    async for doc in collection.aggregate(source_pipeline):
        source_counts[doc["_id"]] = doc["count"]
    
    return {
        "status": "success",
        "data": {
            "total": total,
            "active": active,
            "last_24h_total": last_24h_total,
            "by_type": type_counts,
            "by_severity": severity_counts,
            "by_region": region_counts,
            "by_source": source_counts,
            "last_24h_by_type": last24h_counts,
        }
    }


@router.get("/{disaster_id}")
async def get_disaster(disaster_id: str):
    """Get a single disaster by ID."""
    db = await get_database()
    collection = db["disasters"]
    
    doc = await collection.find_one({"_id": disaster_id})
    if not doc:
        # Try source_id
        doc = await collection.find_one({"source_id": disaster_id})
    
    if not doc:
        return {"status": "error", "message": "Disaster not found"}
    
    doc["id"] = str(doc.pop("_id", ""))
    return {"status": "success", "data": doc}


@router.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            data = await websocket.receive_text()
    except WebSocketDisconnect:
        manager.disconnect(websocket)
