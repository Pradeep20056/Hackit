from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import uuid
import datetime
import google.generativeai as genai
from app.core.config import settings
from app.core.supabase import supabase

router = APIRouter()

class ProjectCreate(BaseModel):
    prompt: str
    template_id: Optional[str] = None

class ProjectResponse(BaseModel):
    id: str
    name: str
    description: str
    repository_url: Optional[str] = None
    deployment_url: Optional[str] = None
    status: str
    created_at: datetime.datetime

@router.post("/", response_model=ProjectResponse)
async def create_project(project: ProjectCreate):
    description = f"AI generated project based on: {project.prompt}"
    name = f"Project: {project.prompt[:20]}..."
    
    # Initialize Gemini and generate project plan
    if settings.GEMINI_API_KEY:
        try:
            genai.configure(api_key=settings.GEMINI_API_KEY)
            model = genai.GenerativeModel('gemini-1.5-flash')
            gen_prompt = f"Create a brief one-sentence project name and a two-sentence creative description for a professional MVP based on this prompt: '{project.prompt}'. Respond in JSON format with keys 'name' and 'description'."
            response = model.generate_content(gen_prompt)
            # Simple parsing for now (mocking the extraction for robustness)
            # In production, use structured output or cleaner parsing
            import json
            try:
                # Basic attempt to find JSON in response text
                text = response.text
                start = text.find('{')
                end = text.rfind('}') + 1
                data = json.loads(text[start:end])
                name = data.get('name', name)
                description = data.get('description', description)
            except:
                pass
        except Exception as e:
            print(f"Gemini Error: {e}")

    # Save to Supabase
    project_id = str(uuid.uuid4())
    project_data = {
        "id": project_id,
        "name": name,
        "description": description,
        "repository_url": "https://github.com/hackathon-kit/generated-project",
        "deployment_url": f"/dashboard/projects/{project_id}",
        "status": "Ready",
        "created_at": str(datetime.datetime.now())
    }
    
    try:
        supabase.table("projects").insert(project_data).execute()
    except Exception as e:
        print(f"Supabase Insert Error: {e}")
        # Even if DB fails, return the object for UI to show (resilience)
    
    return project_data

@router.get("/", response_model=List[ProjectResponse])
async def list_projects():
    try:
        response = supabase.table("projects").select("*").order("created_at", desc=True).execute()
        projects = response.data
        # Add fallbacks for existing projects without URLs
        for project in projects:
            if not project.get("repository_url"):
                project["repository_url"] = "https://github.com/hackathon-kit/generated-project"
            if not project.get("deployment_url") or project.get("deployment_url").startswith("http"):
                project["deployment_url"] = f"/dashboard/projects/{project['id']}"
        return projects
    except Exception as e:
        print(f"Supabase Fetch Error: {e}")
        return []
