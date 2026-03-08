from pydantic import BaseModel, ConfigDict, Field
from typing import Optional, List
from datetime import datetime

class Location(BaseModel):
    type: str = "Point"
    coordinates: List[float]  # [longitude, latitude]

class DisasterEventBase(BaseModel):
    type: str  # "earthquake", "flood", "storm", "wildfire", "volcano", "road_accident"
    title: str
    description: Optional[str] = None
    severity: str  # "low", "medium", "high", "critical"
    location: Location
    timestamp: datetime
    active: bool = True
    source: str = "mock"  # "usgs", "eonet", "gdelt", "mock"
    source_id: Optional[str] = None  # unique id from source API for deduplication
    region: Optional[str] = None  # geographic region
    magnitude: Optional[float] = None
    metadata: Optional[dict] = {}

class DisasterEventCreate(DisasterEventBase):
    pass

class DisasterEventBaseMongo(DisasterEventBase):
    id: str = Field(alias="_id")
    
    model_config = ConfigDict(populate_by_name=True)
