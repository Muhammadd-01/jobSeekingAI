from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from .text_extractor import TextExtractor
from .section_detector import SectionDetector
from .entity_extractor import EntityExtractor
from .skill_taxonomy import SkillTaxonomy

class SkillInfo(BaseModel):
    skill_name: str
    skill_category: Optional[str] = None
    confidence: float = 1.0

class ExperienceInfo(BaseModel):
    job_title: Optional[str] = None
    company: Optional[str] = None
    location: Optional[str] = None
    description: Optional[str] = None
    start_date: Optional[str] = None
    end_date: Optional[str] = None
    is_current: bool = False
    duration_months: Optional[int] = None

class EducationInfo(BaseModel):
    institution: Optional[str] = None
    degree: Optional[str] = None
    field_of_study: Optional[str] = None
    start_date: Optional[str] = None
    end_date: Optional[str] = None
    grade: Optional[str] = None

class LanguageInfo(BaseModel):
    language: str
    proficiency: Optional[str] = None

class CandidateProfile(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    location: Optional[str] = None
    linkedin_url: Optional[str] = None
    github_url: Optional[str] = None
    portfolio_url: Optional[str] = None
    skills: List[SkillInfo] = []
    experience: List[ExperienceInfo] = []
    education: List[EducationInfo] = []
    certifications: List[str] = []
    languages: List[LanguageInfo] = []
    raw_text: str = ""
    sections: Dict[str, str] = {}

class CVParser:
    def __init__(self):
        self.text_extractor = TextExtractor()
        self.section_detector = SectionDetector()
        self.entity_extractor = EntityExtractor()
        self.skill_taxonomy = SkillTaxonomy()
    
    def extract_all_skills(self, raw_text: str, sections: Dict[str, str]) -> List[Dict[str, Any]]:
        # Prefer skills section if exists, else parse full text
        text_to_search = sections.get('skills', '') + '\n' + sections.get('experience', '')
        if len(text_to_search) < 50:
            text_to_search = raw_text
            
        return self.skill_taxonomy.match_skills(text_to_search)

    async def parse(self, file_bytes: bytes, file_type: str) -> CandidateProfile:
        # 1. Extract raw text
        raw_text = self.text_extractor.extract(file_bytes, file_type)
        
        # 2. Detect sections
        sections = self.section_detector.detect_sections(raw_text)
        
        # 3. Extract entities
        contact_info = self.entity_extractor.extract_contact_info(raw_text)
        
        raw_skills = self.extract_all_skills(raw_text, sections)
        skills = [SkillInfo(**s) for s in raw_skills]
        
        exp_text = sections.get('experience', raw_text)
        raw_experience = self.entity_extractor.extract_experience(exp_text)
        experience = [ExperienceInfo(**e) for e in raw_experience]
        
        edu_text = sections.get('education', raw_text)
        raw_education = self.entity_extractor.extract_education(edu_text)
        education = [EducationInfo(**e) for e in raw_education]
        
        certifications = self.entity_extractor.extract_certifications(raw_text)
        
        lang_text = sections.get('languages', raw_text)
        raw_languages = self.entity_extractor.extract_languages(lang_text)
        languages = [LanguageInfo(**l) for l in raw_languages]
        
        # 4. Build structured profile
        return CandidateProfile(
            name=contact_info.get('name'),
            email=contact_info.get('email'),
            phone=contact_info.get('phone'),
            location=contact_info.get('location'),
            linkedin_url=contact_info.get('linkedin'),
            github_url=contact_info.get('github'),
            portfolio_url=contact_info.get('portfolio'),
            skills=skills,
            experience=experience,
            education=education,
            certifications=certifications,
            languages=languages,
            raw_text=raw_text,
            sections=sections
        )
