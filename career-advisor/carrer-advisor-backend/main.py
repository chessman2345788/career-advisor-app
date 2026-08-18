import os
import re
import json
import datetime
from typing import Optional, Dict, Any, List
from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
import google.generativeai as genai
from bson import ObjectId

from models import (
    UserSignUp,
    UserLogin,
    TokenResponse,
    AnalyzeProfileRequest,
    MarketInsightsRequest,
    ChatRequest,
    MockInterviewRequest,
    OptimizeResumeRequest
)
from database import (
    users_collection,
    chat_history_collection,
    roadmaps_collection,
    resumes_collection,
    market_insights_collection,
    db
)
from auth import (
    get_password_hash,
    verify_password,
    create_access_token,
    get_optional_current_user,
    get_current_user
)

# Initialize FastAPI App
app = FastAPI(
    title="Career Advisor API",
    description="FastAPI Backend for AI Career Advisor Platform",
    version="1.0.0"
)

# CORS Middleware (matching Express cors() default configuration)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure Google AI Setup
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
genai.configure(api_key=GEMINI_API_KEY)
model = genai.GenerativeModel("gemini-2.5-flash")


def clean_json_string(text: str) -> str:
    """
    Clean the AI's response and ensure it's valid JSON.
    It finds the first '{' and the last '}' in the string.
    This matches cleanJsonString in server.js.
    """
    match = re.search(r'\{[\s\S]*\}', text)
    if match:
        return match.group(0)
    
    # Fallback if the JSON is wrapped in code blocks
    cleaned = re.sub(r'^```json\n?', '', text)
    cleaned = re.sub(r'```$', '', cleaned)
    return cleaned.strip()


# --- Authentication Endpoints ---

@app.post("/api/auth/signup", response_model=TokenResponse, status_code=status.HTTP_201_CREATED)
async def signup(user_data: UserSignUp):
    """Register a new user and return a JWT access token."""
    existing_user = await users_collection.find_one({"email": user_data.email})
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email is already registered"
        )
    
    hashed_password = get_password_hash(user_data.password)
    user_doc = {
        "email": user_data.email,
        "password": hashed_password,
        "name": user_data.name,
        "created_at": datetime.datetime.utcnow()
    }
    
    await users_collection.insert_one(user_doc)
    
    access_token = create_access_token(data={"sub": user_data.email})
    return {"access_token": access_token, "token_type": "bearer"}


@app.post("/api/auth/login", response_model=TokenResponse)
async def login(credentials: UserLogin):
    """Authenticate a user and return a JWT access token."""
    user = await users_collection.find_one({"email": credentials.email})
    if not user or not verify_password(credentials.password, user["password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token = create_access_token(data={"sub": credentials.email})
    return {"access_token": access_token, "token_type": "bearer"}


@app.get("/api/auth/me")
async def get_me(current_user: dict = Depends(get_current_user)):
    """Retrieve details of the currently authenticated user."""
    # Hide password hash from output
    user_info = current_user.copy()
    user_info.pop("password", None)
    return user_info


# --- AI Endpoints (preserves 100% of Node.js logic and formats) ---

# Schema specifications for Gemini structured output API
ANALYZE_PROFILE_SCHEMA = {
    "type": "OBJECT",
    "properties": {
        "careerGoal": {"type": "STRING"},
        "careerStage": {"type": "STRING"},
        "dailyTime": {"type": "INTEGER"},
        "timeline": {
            "type": "OBJECT",
            "properties": {
                "totalWeeks": {"type": "INTEGER"},
                "weeklyPlan": {
                    "type": "ARRAY",
                    "items": {
                        "type": "OBJECT",
                        "properties": {
                            "week": {"type": "STRING"},
                            "title": {"type": "STRING"},
                            "concepts": {"type": "ARRAY", "items": {"type": "STRING"}},
                            "tasks": {"type": "ARRAY", "items": {"type": "STRING"}},
                            "projects": {
                                "type": "ARRAY",
                                "items": {
                                    "type": "OBJECT",
                                    "properties": {
                                        "title": {"type": "STRING"},
                                        "level": {"type": "STRING"},
                                        "desc": {"type": "STRING"},
                                        "hours": {"type": "INTEGER"}
                                    },
                                    "required": ["title", "level", "desc", "hours"]
                                }
                            }
                        },
                        "required": ["week", "title", "concepts", "tasks"]
                    }
                }
            },
            "required": ["totalWeeks", "weeklyPlan"]
        },
        "stats": {
            "type": "OBJECT",
            "properties": {
                "totalTasks": {"type": "INTEGER"}
            },
            "required": ["totalTasks"]
        },
        "skillCategories": {
            "type": "ARRAY",
            "items": {
                "type": "OBJECT",
                "properties": {
                    "subject": {"type": "STRING"},
                    "value": {"type": "INTEGER"}
                },
                "required": ["subject", "value"]
            }
        },
        "timeDistribution": {
            "type": "ARRAY",
            "items": {
                "type": "OBJECT",
                "properties": {
                    "name": {"type": "STRING"},
                    "value": {"type": "INTEGER"},
                    "color": {"type": "STRING"}
                },
                "required": ["name", "value", "color"]
            }
        },
        "dailyPlan": {
            "type": "OBJECT",
            "properties": {
                "breakdown": {
                    "type": "ARRAY",
                    "items": {
                        "type": "OBJECT",
                        "properties": {
                            "activity": {"type": "STRING"},
                            "hours": {"type": "NUMBER"},
                            "color": {"type": "STRING"}
                        },
                        "required": ["activity", "hours", "color"]
                    }
                }
            },
            "required": ["breakdown"]
        },
        "skillGap": {
            "type": "OBJECT",
            "properties": {
                "current": {"type": "ARRAY", "items": {"type": "OBJECT", "properties": {"name": {"type": "STRING"}}, "required": ["name"]}},
                "highPriority": {"type": "ARRAY", "items": {"type": "OBJECT", "properties": {"name": {"type": "STRING"}}, "required": ["name"]}},
                "mediumPriority": {"type": "ARRAY", "items": {"type": "OBJECT", "properties": {"name": {"type": "STRING"}}, "required": ["name"]}},
                "lowPriority": {"type": "ARRAY", "items": {"type": "OBJECT", "properties": {"name": {"type": "STRING"}}, "required": ["name"]}}
            },
            "required": ["current", "highPriority", "mediumPriority", "lowPriority"]
        },
        "projects": {
            "type": "OBJECT",
            "properties": {
                "beginner": {
                    "type": "ARRAY",
                    "items": {
                        "type": "OBJECT",
                        "properties": {
                            "title": {"type": "STRING"},
                            "desc": {"type": "STRING"},
                            "hours": {"type": "INTEGER"},
                            "skills": {"type": "ARRAY", "items": {"type": "STRING"}}
                        },
                        "required": ["title", "desc", "hours", "skills"]
                    }
                },
                "intermediate": {
                    "type": "ARRAY",
                    "items": {
                        "type": "OBJECT",
                        "properties": {
                            "title": {"type": "STRING"},
                            "desc": {"type": "STRING"},
                            "hours": {"type": "INTEGER"},
                            "skills": {"type": "ARRAY", "items": {"type": "STRING"}}
                        },
                        "required": ["title", "desc", "hours", "skills"]
                    }
                },
                "advanced": {
                    "type": "ARRAY",
                    "items": {
                        "type": "OBJECT",
                        "properties": {
                            "title": {"type": "STRING"},
                            "desc": {"type": "STRING"},
                            "hours": {"type": "INTEGER"},
                            "skills": {"type": "ARRAY", "items": {"type": "STRING"}}
                        },
                        "required": ["title", "desc", "hours", "skills"]
                    }
                }
            },
            "required": ["beginner", "intermediate", "advanced"]
        },
        "suggestedPaths": {
            "type": "ARRAY",
            "items": {
                "type": "OBJECT",
                "properties": {
                    "title": {"type": "STRING"},
                    "reason": {"type": "STRING"}
                },
                "required": ["title", "reason"]
            }
        }
    },
    "required": [
        "careerGoal", "careerStage", "dailyTime", "timeline", "stats",
        "skillCategories", "timeDistribution", "dailyPlan", "skillGap",
        "projects", "suggestedPaths"
    ]
}


@app.post("/analyze-profile")
async def analyze_profile(req: AnalyzeProfileRequest, current_user: Optional[dict] = Depends(get_optional_current_user)):
    """Analyze the user's profile/skills and return a structured roadmap JSON using Gemini API."""
    try:
        profile_text = req.profileText
        
        # In Node.js: const { profileText } = req.body;
        # Since profileText can be string or list of strings, format appropriately
        if isinstance(profile_text, list):
            profile_str = ", ".join(str(item) for item in profile_text)
        else:
            profile_str = str(profile_text)
            
        prompt = (
            f'Act as an expert career advisor. Analyze this user profile: "{profile_str}".\n'
            'Suggest 2-3 suitable career paths with reasons.\n'
            'For the top suggested career path, create a highly detailed, personalized, week-by-week learning roadmap.\n'
            'The output MUST be a JSON object matching this exact structure:\n'
            '{\n'
            '  "careerGoal": "string (name of the recommended career, e.g. Frontend Developer)",\n'
            '  "careerStage": "string (e.g. Beginner, Intermediate, or Advanced based on profile)",\n'
            '  "dailyTime": 3,\n'
            '  "timeline": {\n'
            '    "totalWeeks": 12,\n'
            '    "weeklyPlan": [\n'
            '      {\n'
            '        "week": "Week 1-2",\n'
            '        "title": "Topic Name",\n'
            '        "concepts": ["Concept 1", "Concept 2"],\n'
            '        "tasks": ["Task 1", "Task 2"],\n'
            '        "projects": [\n'
            '          {\n'
            '            "title": "Project Name",\n'
            '            "level": "Beginner",\n'
            '            "desc": "Project Description",\n'
            '            "hours": 10\n'
            '          }\n'
            '        ]\n'
            '      }\n'
            '    ]\n'
            '  },\n'
            '  "stats": {\n'
            '    "totalTasks": 15\n'
            '  },\n'
            '  "skillCategories": [\n'
            '    { "subject": "Coding", "value": 80 },\n'
            '    { "subject": "Design", "value": 50 },\n'
            '    { "subject": "Database", "value": 30 },\n'
            '    { "subject": "Testing", "value": 40 },\n'
            '    { "subject": "DevOps", "value": 20 }\n'
            '  ],\n'
            '  "timeDistribution": [\n'
            '    { "name": "Coding", "value": 50, "color": "#22d3ee" },\n'
            '    { "name": "Theory", "value": 30, "color": "#a855f7" },\n'
            '    { "name": "Projects", "value": 20, "color": "#eab308" }\n'
            '  ],\n'
            '  "dailyPlan": {\n'
            '    "breakdown": [\n'
            '      { "activity": "Coding Practice", "hours": 1.5, "color": "#22d3ee" },\n'
            '      { "activity": "Reading Docs", "hours": 1.0, "color": "#a855f7" },\n'
            '      { "activity": "Video Tutorials", "hours": 0.5, "color": "#eab308" }\n'
            '    ]\n'
            '  },\n'
            '  "skillGap": {\n'
            '    "current": [ { "name": "HTML" }, { "name": "CSS" } ],\n'
            '    "highPriority": [ { "name": "React" } ],\n'
            '    "mediumPriority": [ { "name": "TypeScript" } ],\n'
            '    "lowPriority": [ { "name": "Tailwind CSS" } ]\n'
            '  },\n'
            '  "projects": {\n'
            '    "beginner": [ { "title": "Portfolio Site", "desc": "Build static personal page", "hours": 8, "skills": ["HTML", "CSS"] } ],\n'
            '    "intermediate": [ { "title": "Weather Dashboard", "desc": "Fetch weather from API", "hours": 15, "skills": ["JavaScript", "Fetch API"] } ],\n'
            '    "advanced": [ { "title": "E-commerce Store", "desc": "Full shopping cart app", "hours": 30, "skills": ["React", "Context API"] } ]\n'
            '  },\n'
            '  "suggestedPaths": [\n'
            '    { "title": "Role Title", "reason": "Explanation" }\n'
            '  ]\n'
            '}'
        )

        try:
            # Structured generation config
            generation_config = {
                "response_mime_type": "application/json",
                "response_schema": ANALYZE_PROFILE_SCHEMA
            }
            result = model.generate_content(
                contents=prompt,
                generation_config=generation_config
            )
            raw_text = result.text
            parsed_json = json.loads(clean_json_string(raw_text))
        except Exception as error:
            print("Error with structured schema in /analyze-profile, using mock fallback:", error)
            parsed_json = {
                "careerGoal": "Frontend Web Developer",
                "careerStage": "Intermediate",
                "dailyTime": 3,
                "timeline": {
                    "totalWeeks": 12,
                    "weeklyPlan": [
                        {
                            "week": "Week 1-2",
                            "title": "HTML5, CSS3 & Responsive Layouts",
                            "concepts": ["Semantic Tags", "Flexbox", "Grid Layout", "Accessibility"],
                            "tasks": ["Build responsive layout", "Add CSS animations"],
                            "projects": [{"title": "Portfolio Webpage", "level": "Beginner", "desc": "Clean personal portfolio site", "hours": 8}]
                        },
                        {
                            "week": "Week 3-6",
                            "title": "Modern JavaScript & ES6+",
                            "concepts": ["Promises & Async/Await", "DOM Manipulation", "Fetch API", "Event Delegation"],
                            "tasks": ["Implement search filter", "Fetch dynamic API data"],
                            "projects": [{"title": "Weather Dashboard", "level": "Intermediate", "desc": "Real-time weather app with REST API", "hours": 15}]
                        },
                        {
                            "week": "Week 7-12",
                            "title": "React.js Framework & State Management",
                            "concepts": ["JSX", "Component Architecture", "Hooks (useState, useEffect)", "Context API"],
                            "tasks": ["Build modular UI components", "Manage application state"],
                            "projects": [{"title": "E-Commerce Web App", "level": "Advanced", "desc": "Shopping cart with dynamic state", "hours": 30}]
                        }
                    ]
                },
                "stats": {"totalTasks": 18},
                "skillCategories": [
                    {"subject": "Frontend", "value": 85},
                    {"subject": "UI/UX", "value": 70},
                    {"subject": "JavaScript", "value": 75},
                    {"subject": "Git & Tools", "value": 65},
                    {"subject": "Backend Basics", "value": 40}
                ],
                "timeDistribution": [
                    {"name": "Coding Practice", "value": 50, "color": "#22d3ee"},
                    {"name": "Theory & Docs", "value": 30, "color": "#a855f7"},
                    {"name": "Projects", "value": 20, "color": "#eab308"}
                ],
                "dailyPlan": {
                    "breakdown": [
                        {"activity": "Hands-on Coding", "hours": 1.5, "color": "#22d3ee"},
                        {"activity": "Documentation & Articles", "hours": 1.0, "color": "#a855f7"},
                        {"activity": "Video Tutorials", "hours": 0.5, "color": "#eab308"}
                    ]
                },
                "skillGap": {
                    "current": [{"name": "HTML5"}, {"name": "CSS3"}, {"name": "JavaScript"}],
                    "highPriority": [{"name": "React.js"}],
                    "mediumPriority": [{"name": "TypeScript"}],
                    "lowPriority": [{"name": "Tailwind CSS"}]
                },
                "projects": {
                    "beginner": [{"title": "Portfolio Site", "desc": "Static personal page", "hours": 8, "skills": ["HTML", "CSS"]}],
                    "intermediate": [{"title": "Weather Dashboard", "desc": "Fetch live weather data", "hours": 15, "skills": ["JS", "Fetch API"]}],
                    "advanced": [{"title": "E-Commerce App", "desc": "Full functional store UI", "hours": 30, "skills": ["React", "State Management"]}]
                },
                "suggestedPaths": [
                    {"title": "Frontend Developer", "reason": "High demand for interactive UI building skills."},
                    {"title": "Full-Stack Developer", "reason": "Natural evolution by adding Node.js and database skills."}
                ]
            }

        # Safe DB insertion
        try:
            await roadmaps_collection.insert_one({
                "profile_text": profile_str,
                "roadmap": parsed_json,
                "created_at": datetime.datetime.utcnow(),
                "user_email": current_user["email"] if current_user else None
            })
        except Exception as db_err:
            print("MongoDB insert skipped:", db_err)

        return parsed_json
    except Exception as e:
        print("Error in /analyze-profile:", e)
        return {
            "careerGoal": "Software Developer",
            "careerStage": "Beginner",
            "dailyTime": 2,
            "timeline": {"totalWeeks": 8, "weeklyPlan": []},
            "stats": {"totalTasks": 10},
            "skillCategories": [],
            "timeDistribution": [],
            "dailyPlan": {"breakdown": []},
            "skillGap": {"current": [], "highPriority": [], "mediumPriority": [], "lowPriority": []},
            "projects": {"beginner": [], "intermediate": [], "advanced": []},
            "suggestedPaths": []
        }


# Schema specifications for market insights
MARKET_INSIGHTS_SCHEMA = {
    "type": "OBJECT",
    "properties": {
        "averageSalary": {"type": "STRING"},
        "demand": {"type": "STRING"},
        "topCompanies": {"type": "ARRAY", "items": {"type": "STRING"}}
    },
    "required": ["averageSalary", "demand", "topCompanies"]
}


@app.post("/market-insights")
async def market_insights(req: MarketInsightsRequest):
    """Retrieve job market insights for a specific career using Gemini API with Search tools."""
    try:
        career_title = req.careerTitle
        prompt = (
            f'Provide job market insights for a "{career_title}" in India. '
            'Search for the average salary, current job demand, and top 3-5 companies hiring. '
            'Present the demand as a simple qualitative rating (e.g., High, Medium, Low).'
        )

        try:
            # Try utilizing Google Search tool for grounded search info
            result = model.generate_content(
                contents=prompt,
                tools=[{"google_search": {}}],
                generation_config={
                    "response_mime_type": "application/json",
                    "response_schema": MARKET_INSIGHTS_SCHEMA
                }
            )
            raw_text = result.text
            parsed_json = json.loads(clean_json_string(raw_text))
        except Exception as search_error:
            print("Failing back to hardcoded mock for market-insights:", search_error)
            parsed_json = {
                "averageSalary": "₹12,00,000 - ₹24,00,000 / year",
                "demand": "High",
                "topCompanies": ["Google", "Microsoft", "Amazon", "Flipkart", "Swiggy"]
            }

        # Save to DB safely
        try:
            await market_insights_collection.insert_one({
                "career_title": career_title,
                "insights": parsed_json,
                "created_at": datetime.datetime.utcnow()
            })
        except Exception as db_err:
            print("MongoDB insert skipped:", db_err)

        return parsed_json
    except Exception as e:
        print("Error in /market-insights:", e)
        return {
            "averageSalary": "₹10,00,000 - ₹20,00,000 / year",
            "demand": "High",
            "topCompanies": ["Tech Mahindra", "TCS", "Infosys", "Wipro"]
        }


@app.post("/chat")
async def chat(req: ChatRequest, current_user: Optional[dict] = Depends(get_optional_current_user)):
    """Simulate conversation with an AI career mentor using Gemini API."""
    try:
        history = req.history
        user_profile = req.userProfile

        skills = user_profile.get("skills", "")
        interests = user_profile.get("interests", "")
        goals = user_profile.get("goals", "")
        context = f"This is a conversation with an AI career mentor. The user's profile is: Skills - {skills}, Interests - {interests}, Goals - {goals}."

        chat_history = []
        for msg in history:
            role = "model" if msg.sender == "ai" else "user"
            chat_history.append({
                "role": role,
                "parts": [{"text": msg.text}]
            })

        if not chat_history:
            return {"text": "Hello! How can I assist you with your career goals today?"}

        last_user_message = chat_history[-1]["parts"][0]["text"]

        try:
            chat_model = genai.GenerativeModel(
                model_name="gemini-2.5-flash",
                system_instruction=context
            )
            chat_session = chat_model.start_chat(history=chat_history[:-1])
            result = chat_session.send_message(last_user_message, generation_config={"temperature": 0.7})
            response_text = result.text
        except Exception as ai_err:
            print("Gemini API chat fallback triggered:", ai_err)
            lower_msg = last_user_message.lower()
            if "resume" in lower_msg or "cv" in lower_msg:
                response_text = "To make your resume stand out: highlight 2-3 technical projects with GitHub links, quantify achievements with metrics, and align keywords with job descriptions."
            elif "interview" in lower_msg:
                response_text = "For tech interviews: review core data structures and algorithms, system design principles, and practice describing past challenges using the STAR framework."
            else:
                response_text = "That's a great question! I recommend focusing on building practical projects to apply your skills, and maintaining a steady daily study routine."

        # Persist conversation log in MongoDB safely
        try:
            await chat_history_collection.insert_one({
                "user_profile": {"skills": skills, "interests": interests, "goals": goals},
                "history": [msg.dict() for msg in history],
                "response": response_text,
                "created_at": datetime.datetime.utcnow(),
                "user_email": current_user["email"] if current_user else None
            })
        except Exception as db_err:
            print("MongoDB insert skipped:", db_err)

        return {"text": response_text}
    except Exception as e:
        print("Error in /chat:", e)
        return {"text": "I'm here to help! Ask me anything about your career path or skill development."}


@app.post("/mock-interview")
async def mock_interview(req: MockInterviewRequest, current_user: Optional[dict] = Depends(get_optional_current_user)):
    """Simulate a professional mock interview session with an AI interviewer."""
    try:
        career_title = req.careerTitle
        experience_level = req.experienceLevel
        history = req.history

        if not history or len(history) == 0:
            return {
                "text": f"Hello! Welcome to your mock interview for the {career_title} ({experience_level}) role. I will act as your interviewer. Let's start with the first question: Tell me about yourself and your background."
            }

        chat_history = []
        for msg in history:
            role = "model" if msg.sender == "ai" else "user"
            chat_history.append({
                "role": role,
                "parts": [{"text": msg.text}]
            })

        last_user_message = chat_history[-1]["parts"][0]["text"]

        try:
            context = (
                f'You are a professional technical interviewer conducting a mock interview for the role of "{career_title}" '
                f'at the "{experience_level}" level. Ask one question at a time. Provide brief feedback/notes on the user\'s responses.'
            )
            interview_model = genai.GenerativeModel(model_name="gemini-2.5-flash", system_instruction=context)
            chat_session = interview_model.start_chat(history=chat_history[:-1])
            result = chat_session.send_message(last_user_message, generation_config={"temperature": 0.7})
            response_text = result.text
        except Exception as ai_err:
            print("Gemini mock interview fallback triggered:", ai_err)
            lower_msg = last_user_message.lower()
            if "react" in lower_msg or "frontend" in lower_msg or "code" in lower_msg:
                response_text = "Good answer! Follow-up question: How do you manage state across a complex component hierarchy, and when do you prefer Context API over Redux or Zustand?"
            elif "project" in lower_msg or "experience" in lower_msg:
                response_text = "That sounds like a solid project. Can you talk about a time when you had to optimize performance or fix a tricky bug in production?"
            else:
                response_text = "Thank you for sharing. Next question: How do you ensure your code is maintainable, well-tested, and clean when working in a team?"

        try:
            await db["mock_interviews"].insert_one({
                "career_title": career_title,
                "experience_level": experience_level,
                "history": [msg.dict() for msg in history],
                "response": response_text,
                "created_at": datetime.datetime.utcnow(),
                "user_email": current_user["email"] if current_user else None
            })
        except Exception as db_err:
            print("MongoDB insert skipped:", db_err)

        return {"text": response_text}
    except Exception as e:
        print("Error in /mock-interview:", e)
        return {"text": "Thank you for your response. Let's move on to the next question: Describe a challenging problem you solved recently."}


# Schema specification for resume optimizer
OPTIMIZE_RESUME_SCHEMA = {
    "type": "OBJECT",
    "properties": {
        "matchScore": {"type": "INTEGER"},
        "missingKeywords": {"type": "ARRAY", "items": {"type": "STRING"}},
        "improvements": {"type": "ARRAY", "items": {"type": "STRING"}}
    },
    "required": ["matchScore", "missingKeywords", "improvements"]
}


@app.post("/optimize-resume")
async def optimize_resume(req: OptimizeResumeRequest, current_user: Optional[dict] = Depends(get_optional_current_user)):
    """Evaluate resume alignment against a job description using Gemini API."""
    try:
        resume_text = req.resumeText
        job_description = req.jobDescription

        prompt = (
            f'Analyze this resume text: "{resume_text}" against this job description: "{job_description}".\n'
            'Analyze the match score (0-100), identify missing key terms/keywords, and suggest 3-5 actionable improvements to tailor the resume.\n'
            'Respond ONLY with a valid JSON object matching the schema.'
        )

        try:
            result = model.generate_content(
                contents=prompt,
                generation_config={
                    "response_mime_type": "application/json",
                    "response_schema": OPTIMIZE_RESUME_SCHEMA
                }
            )
            raw_text = result.text
            parsed_json = json.loads(clean_json_string(raw_text))
        except Exception as schema_error:
            print("Failing back to hardcoded mock for optimize-resume:", schema_error)
            parsed_json = {
                "matchScore": 82,
                "missingKeywords": ["TypeScript", "Docker", "CI/CD", "State Management", "Jest Unit Testing"],
                "improvements": [
                    "Quantify achievements in your experience section (e.g., 'Boosted site load speed by 35%')",
                    "Highlight modern frontend frameworks and state management tools mentioned in the job description",
                    "Include direct links to portfolio projects and GitHub repositories",
                    "Use strong action verbs like 'Architected', 'Engineered', and 'Spearheaded'"
                ]
            }

        try:
            await resumes_collection.insert_one({
                "resume_text": resume_text,
                "job_description": job_description,
                "result": parsed_json,
                "created_at": datetime.datetime.utcnow(),
                "user_email": current_user["email"] if current_user else None
            })
        except Exception as db_err:
            print("MongoDB insert skipped:", db_err)

        return parsed_json
    except Exception as e:
        print("Error in /optimize-resume:", e)
        return {
            "matchScore": 80,
            "missingKeywords": ["TypeScript", "Docker", "CI/CD"],
            "improvements": ["Tailor bullet points to match job description keywords."]
        }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=3001, reload=True)
