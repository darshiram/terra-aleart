from motor.motor_asyncio import AsyncIOMotorClient
from app.config import settings

class Database:
    client: AsyncIOMotorClient = None
    connected: bool = False

db = Database()

# In-memory fallback when MongoDB is unavailable
class InMemoryCollection:
    """Fallback collection that stores data in memory when MongoDB is unavailable."""
    def __init__(self):
        self._data = {}  # source_id -> doc
    
    async def find_one(self, query):
        if "_id" in query:
            return self._data.get(query["_id"])
        if "source_id" in query:
            return self._data.get(query["source_id"])
        for doc in self._data.values():
            match = True
            for k, v in query.items():
                if doc.get(k) != v:
                    match = False
                    break
            if match:
                return doc
        return None
    
    async def insert_one(self, doc):
        key = doc.get("_id") or doc.get("source_id", id(doc))
        self._data[key] = doc
        return type('Result', (), {'inserted_id': key})()
    
    async def update_one(self, query, update):
        doc = await self.find_one(query)
        if doc and "$set" in update:
            doc.update(update["$set"])
    
    async def count_documents(self, query):
        if not query:
            return len(self._data)
        count = 0
        for doc in self._data.values():
            if self._matches(doc, query):
                count += 1
        return count
    
    def _matches(self, doc, query):
        for k, v in query.items():
            if k == "$or":
                if not any(self._matches(doc, cond) for cond in v):
                    return False
                continue
            if isinstance(v, dict):
                for op, val in v.items():
                    if op == "$in":
                        if doc.get(k) not in val:
                            return False
                    elif op == "$gte":
                        if doc.get(k) is None or str(doc.get(k)) < str(val):
                            return False
                    elif op == "$lte":
                        if doc.get(k) is None or str(doc.get(k)) > str(val):
                            return False
                    elif op == "$ne":
                        if doc.get(k) == val:
                            return False
                    elif op == "$regex":
                        import re
                        flags = 0
                        opts = v.get("$options", "")
                        if "i" in opts:
                            flags = re.IGNORECASE
                        if not re.search(val, str(doc.get(k, "")), flags):
                            return False
            else:
                if doc.get(k) != v:
                    return False
        return True
    
    def find(self, query=None):
        return InMemoryCursor(self._data, query or {}, self._matches)
    
    def aggregate(self, pipeline):
        return InMemoryAggregation(self._data, pipeline, self._matches)
    
    async def create_index(self, *args, **kwargs):
        pass  # No-op for in-memory


class InMemoryCursor:
    def __init__(self, data, query, matches_fn):
        self._items = [doc for doc in data.values() if matches_fn(doc, query)]
        self._sort_key = None
        self._sort_dir = -1
        self._skip_val = 0
        self._limit_val = None
    
    def sort(self, key, direction=-1):
        self._sort_key = key
        self._sort_dir = direction
        return self
    
    def skip(self, n):
        self._skip_val = n
        return self
    
    def limit(self, n):
        self._limit_val = n
        return self
    
    def __aiter__(self):
        items = self._items
        if self._sort_key:
            items = sorted(items, key=lambda x: str(x.get(self._sort_key, "")), reverse=(self._sort_dir == -1))
        if self._skip_val:
            items = items[self._skip_val:]
        if self._limit_val:
            items = items[:self._limit_val]
        self._iterator = iter(items)
        return self
    
    async def __anext__(self):
        try:
            return next(self._iterator)
        except StopIteration:
            raise StopAsyncIteration


class InMemoryAggregation:
    def __init__(self, data, pipeline, matches_fn):
        self._results = self._execute(data, pipeline, matches_fn)
    
    def _execute(self, data, pipeline, matches_fn):
        docs = list(data.values())
        results = []
        for stage in pipeline:
            if "$match" in stage:
                docs = [d for d in docs if matches_fn(d, stage["$match"])]
            elif "$group" in stage:
                grp = stage["$group"]
                group_key = grp["_id"]
                groups = {}
                for doc in docs:
                    key = doc.get(group_key.lstrip("$")) if isinstance(group_key, str) and group_key.startswith("$") else group_key
                    if key not in groups:
                        groups[key] = 0
                    for field, op in grp.items():
                        if field == "_id":
                            continue
                        if isinstance(op, dict) and "$sum" in op:
                            groups[key] += op["$sum"]
                results = [{"_id": k, "count": v} for k, v in groups.items()]
                docs = results
            elif "$sort" in stage:
                sort_field = list(stage["$sort"].keys())[0]
                sort_dir = list(stage["$sort"].values())[0]
                docs = sorted(docs, key=lambda x: x.get(sort_field, 0), reverse=(sort_dir == -1))
                results = docs
            elif "$limit" in stage:
                docs = docs[:stage["$limit"]]
                results = docs
        return results or docs
    
    def __aiter__(self):
        self._iterator = iter(self._results)
        return self
    
    async def __anext__(self):
        try:
            return next(self._iterator)
        except StopIteration:
            raise StopAsyncIteration


class InMemoryDB:
    def __init__(self):
        self._collections = {}
    
    def __getitem__(self, name):
        if name not in self._collections:
            self._collections[name] = InMemoryCollection()
        return self._collections[name]


_fallback_db = InMemoryDB()


async def get_database():
    if db.connected and db.client:
        return db.client[settings.DATABASE_NAME]
    return _fallback_db


async def connect_to_mongo():
    try:
        db.client = AsyncIOMotorClient(settings.MONGODB_URL, serverSelectionTimeoutMS=5000)
        # Test the connection
        await db.client.admin.command('ping')
        db.connected = True
        print("Connected to MongoDB")
    except Exception as e:
        db.connected = False
        print(f"[Warning] MongoDB not available, using in-memory storage: {e}")
        print("[Info] Data will not persist across restarts. Install MongoDB for persistence.")


async def close_mongo_connection():
    if db.client:
        db.client.close()
        print("Closed MongoDB connection")
