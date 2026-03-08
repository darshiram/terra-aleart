import os

class Settings:
    PROJECT_NAME: str = "Disaster Intelligence Platform"
    MONGODB_URL: str = os.getenv("MONGODB_URL", "mongodb://localhost:27017")
    DATABASE_NAME: str = os.getenv("DATABASE_NAME", "disaster_intelligence")
    
    # API Endpoints
    USGS_EARTHQUAKE_URL: str = "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson"
    NASA_EONET_URL: str = "https://eonet.gsfc.nasa.gov/api/v3/events"
    GDELT_ROAD_ACCIDENT_URL: str = "http://api.gdeltproject.org/api/v2/doc/doc?query=%22road%20accident%22&mode=ArtList&maxrecords=50&format=json"
    
    # Fetch intervals (seconds)
    USGS_FETCH_INTERVAL: int = 60
    EONET_FETCH_INTERVAL: int = 300
    GDELT_FETCH_INTERVAL: int = 60
    GDELT_MIN_DELAY: int = 10  # minimum delay between GDELT requests

settings = Settings()
