from pydantic import BaseModel, Field
from typing import List, Optional, Union, Dict, Any

# --- Auth Models ---
class UserSignUp(BaseModel):
    email: str = Field(..., example="user@example.com")
    password: str = Field(..., min_length=6, example="password123")
    name: Optional[str] = Field(None, example="Harsh Kumar Mishra")

class UserLogin(BaseModel):
    email: str = Field(..., example="user@example.com")
    password: str = Field(..., example="password123")

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


# --- AI Models Requests ---
class AnalyzeProfileRequest(BaseModel):
    profileText: Union[str, List[str], Any] = Field(..., description="User profile description or list of skills")

class MarketInsightsRequest(BaseModel):
    careerTitle: str = Field(..., description="Name of the career/role")

class ChatMessage(BaseModel):
    sender: str = Field(..., description="Role of the sender: 'user' or 'ai'")
    text: str = Field(..., description="Text of the message")

class ChatRequest(BaseModel):
    history: List[ChatMessage] = Field(default_factory=list, description="Chat messages history")
    userProfile: Dict[str, Any] = Field(..., description="User's profile details containing skills, interests, and goals")

class MockInterviewRequest(BaseModel):
    careerTitle: str = Field(..., description="Target job title")
    experienceLevel: str = Field(..., description="Candidate's level (e.g., Entry, Mid, Senior)")
    history: Optional[List[ChatMessage]] = Field(default=None, description="Previous messages in the interview conversation")

class OptimizeResumeRequest(BaseModel):
    resumeText: str = Field(..., description="Full text from user's resume")
    jobDescription: str = Field(..., description="Target job description")
