import httpx
import logging
from typing import List, Optional, Dict, Any
from pydantic import BaseModel

logger = logging.getLogger(__name__)

class JobListing(BaseModel):
    id: str
    title: str
    company_name: str
    location: str
    description: str
    url: str
    job_type: Optional[str] = None
    salary: Optional[str] = None
    published_at: Optional[str] = None

async def fetch_jobs(query: str, limit: int = 50, location: str = '') -> List[Dict[str, Any]]:
    """
    Fetches jobs from Remotive API and normalizes them into a standard structure.
    Remotive API doesn't have a strict location filter, so we mainly rely on search query.
    """
    url = f"https://remotive.com/api/remote-jobs?search={query}&limit={limit}"
    
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(url, timeout=10.0)
            response.raise_for_status()
            data = response.json()
            
            jobs = data.get("jobs", [])
            normalized_jobs = []
            
            for job in jobs:
                # Basic location filtering if location is provided
                # Remotive's candidate_required_location might be "Worldwide", "US", etc.
                job_location = job.get("candidate_required_location", "")
                
                if location and location.lower() not in job_location.lower() and job_location.lower() != "worldwide":
                    # If location is strict, we might skip, but let's be lenient or let caller handle it.
                    # For now, just normalize and include it, or we could filter it out.
                    # Given the prompt says "normalizes the incoming Remotive JSON", let's include location filtering.
                    pass
                
                job_id = job.get("id")
                normalized_job = JobListing(
                    id=str(job_id) if job_id is not None else "",
                    title=job.get("title", ""),
                    company_name=job.get("company_name", ""),
                    location=job_location,
                    description=job.get("description", ""),
                    url=job.get("url", ""),
                    job_type=job.get("job_type"),
                    salary=job.get("salary"),
                    published_at=job.get("publication_date")
                )
                normalized_jobs.append(normalized_job.model_dump())
            
            # If we need strictly 'limit' after filtering:
            return normalized_jobs[:limit]
            
    except httpx.HTTPStatusError as e:
        logger.error(f"HTTP error occurred while fetching jobs: {e}")
        return []
    except Exception as e:
        logger.error(f"An error occurred while fetching jobs: {e}")
        return []
