from fastapi import FastAPI, UploadFile, File, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
import logging

from auth import get_api_key
from models.cv_parser.parser import CVParser, CandidateProfile
from models.cv_parser.skill_taxonomy import SkillTaxonomy

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="JobSeeking AI - ML Service",
    description="ML service for CV parsing, job matching, and ranking",
    version="0.1.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Restrict in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

cv_parser = CVParser()
skill_taxonomy = SkillTaxonomy()

class SkillExtractionRequest(BaseModel):
    text: str

class JobDescription(BaseModel):
    id: str
    title: str
    description: str

class MatchRequest(BaseModel):
    candidate_profile: CandidateProfile
    job_description: str

class RankRequest(BaseModel):
    candidate_profile: CandidateProfile
    jobs: List[JobDescription]

@app.get("/health")
async def health_check():
    return {"status": "healthy", "version": "0.1.0"}

@app.post("/parse-cv", response_model=CandidateProfile)
async def parse_cv(
    file: UploadFile = File(...),
    api_key: str = Depends(get_api_key)
):
    try:
        content = await file.read()
        
        # Max file size 10MB
        from config import settings
        if len(content) > settings.MAX_FILE_SIZE:
            raise HTTPException(status_code=400, detail="File too large")
            
        profile = await cv_parser.parse(content, file.content_type or file.filename)
        return profile
    except Exception as e:
        logger.error(f"Error parsing CV: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/extract-skills")
async def extract_skills(
    request: SkillExtractionRequest,
    api_key: str = Depends(get_api_key)
):
    try:
        skills = skill_taxonomy.match_skills(request.text)
        return {"skills": skills}
    except Exception as e:
        logger.error(f"Error extracting skills: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/match-job")
async def match_job(
    request: MatchRequest,
    api_key: str = Depends(get_api_key)
):
    # Placeholder for Phase 3
    from models.job_matcher.matcher import JobMatcher
    matcher = JobMatcher()
    
    # Convert CandidateProfile to dict for the placeholder matcher
    profile_dict = request.candidate_profile.model_dump()
    result = await matcher.match(profile_dict, request.job_description)
    return result

@app.post("/rank-jobs")
async def rank_jobs(
    request: RankRequest,
    api_key: str = Depends(get_api_key)
):
    # Placeholder for Phase 6
    # from models.ranking_model.ranker import JobRanker
    # ranker = JobRanker()
    
    ranked_jobs = []
    for i, job in enumerate(request.jobs):
        ranked_jobs.append({
            "job_id": job.id,
            "rank": i + 1,
            "score": 0.5,
            "reasons": ["Ranking engine not yet trained - Phase 6"]
        })
        
    return {"ranked_jobs": ranked_jobs}

@app.get("/search-jobs")
async def search_jobs(
    q: str = "",
    limit: int = 50,
    location: str = "",
    api_key: str = Depends(get_api_key)
):
    try:
        from models.job_matcher.job_aggregator import fetch_jobs
        jobs = await fetch_jobs(query=q, limit=limit, location=location)
        return {"jobs": jobs}
    except Exception as e:
        logger.error(f"Error searching jobs: {e}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app:app", host="0.0.0.0", port=8000, reload=True)
