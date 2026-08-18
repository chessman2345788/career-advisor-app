import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

MONGODB_URI = os.getenv("MONGODB_URI", "mongodb://localhost:27017")
MONGODB_DB_NAME = os.getenv("MONGODB_DB_NAME", "career_advisor")

# Initialize Motor Client
client = AsyncIOMotorClient(MONGODB_URI)
db = client[MONGODB_DB_NAME]

# Expose collections
users_collection = db["users"]
chat_history_collection = db["chat_history"]
roadmaps_collection = db["roadmaps"]
resumes_collection = db["resumes"]
market_insights_collection = db["market_insights"]

print(f"🔌 Connected to MongoDB database: '{MONGODB_DB_NAME}'")
