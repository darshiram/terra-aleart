from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import asyncio
from app.api.routers import disasters
from app.api.routers.disasters import manager
from app.services.data_scheduler import start_all_fetchers
from app.database import connect_to_mongo, close_mongo_connection, get_database

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    await connect_to_mongo()
    
    # Create indexes (graceful - don't crash if MongoDB is unavailable)
    try:
        db = await get_database()
        collection = db["disasters"]
        await collection.create_index("source_id", unique=True, sparse=True)
        await collection.create_index("type")
        await collection.create_index("timestamp")
        await collection.create_index("severity")
        await collection.create_index("region")
        await collection.create_index("source")
        print("[Startup] MongoDB indexes created")
    except Exception as e:
        print(f"[Startup] Warning: Could not create indexes: {e}")
    
    # Start real data fetchers
    fetcher_tasks = await start_all_fetchers(manager)
    yield
    # Shutdown
    for task in fetcher_tasks:
        task.cancel()
    await close_mongo_connection()

app = FastAPI(
    title="Disaster Intelligence Platform API", 
    description="API for monitoring real-time natural disasters.",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "System Operational. Welcome to Disaster Intelligence Platform API."}

app.include_router(disasters.router, prefix="/api/disasters", tags=["disasters"])
