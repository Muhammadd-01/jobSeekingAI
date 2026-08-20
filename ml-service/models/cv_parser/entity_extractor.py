import re
import spacy
from typing import List, Dict, Any, Optional

class EntityExtractor:
    def __init__(self, spacy_model: str = "en_core_web_sm"):
        try:
            self.nlp = spacy.load(spacy_model)
        except OSError:
            # Fallback if model not downloaded
            import subprocess
            subprocess.run(["python", "-m", "spacy", "download", spacy_model])
            self.nlp = spacy.load(spacy_model)

    def extract_contact_info(self, text: str) -> Dict[str, Any]:
        info = {
            "name": None,
            "email": None,
            "phone": None,
            "linkedin": None,
            "github": None,
            "portfolio": None,
            "location": None
        }

        # Email
        email_match = re.search(r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}', text)
        if email_match:
            info["email"] = email_match.group(0)

        # Phone (International format)
        phone_match = re.search(r'(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}', text)
        if phone_match:
            info["phone"] = phone_match.group(0)

        # LinkedIn
        linkedin_match = re.search(r'(?:https?:\/\/)?(?:www\.)?linkedin\.com\/(?:in|profile)\/[a-zA-Z0-9_-]+', text)
        if linkedin_match:
            info["linkedin"] = linkedin_match.group(0)

        # GitHub
        github_match = re.search(r'(?:https?:\/\/)?(?:www\.)?github\.com\/[a-zA-Z0-9_-]+', text)
        if github_match:
            info["github"] = github_match.group(0)

        # Other URLs for portfolio
        url_matches = re.finditer(r'https?:\/\/(?:www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_\+.~#?&\/\/=]*)', text)
        for match in url_matches:
            url = match.group(0)
            if 'linkedin.com' not in url and 'github.com' not in url:
                if not info["portfolio"]:
                    info["portfolio"] = url

        # Name extraction using spaCy on the first few lines
        first_lines = "\n".join(text.split('\n')[:10])
        doc = self.nlp(first_lines)
        for ent in doc.ents:
            if ent.label_ == "PERSON" and not info["name"]:
                # Basic validation for name
                if len(ent.text.split()) >= 1 and '\n' not in ent.text:
                    info["name"] = ent.text.strip()
                    break

        return info

    def extract_experience(self, text: str) -> List[Dict[str, Any]]:
        # This is a simplified extraction. In a real scenario, this would use a more complex NER or LLM
        experience = []
        # Look for general patterns like date ranges to identify job blocks
        lines = text.split('\n')
        current_job = {}
        desc_lines = []
        
        for line in lines:
            line = line.strip()
            if not line:
                continue
                
            # Naive date pattern check: YYYY or Month YYYY to Present/YYYY
            date_pattern = r'((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{4}|\d{4})\s*(?:-|to)\s*((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{4}|\d{4}|Present|Current)'
            date_match = re.search(date_pattern, line, re.IGNORECASE)
            
            if date_match:
                if current_job:
                    current_job['description'] = '\n'.join(desc_lines)
                    experience.append(current_job)
                
                current_job = {
                    'job_title': '',
                    'company': '',
                    'location': '',
                    'description': '',
                    'start_date': date_match.group(1),
                    'end_date': date_match.group(2),
                    'is_current': 'present' in date_match.group(2).lower() or 'current' in date_match.group(2).lower(),
                    'duration_months': None
                }
                desc_lines = []
                
                # Try to extract title and company from the same line or previous
                parts = re.split(date_pattern, line, flags=re.IGNORECASE)
                if parts[0].strip():
                    # Simple heuristic: Split by 'at' or '-'
                    tc_parts = re.split(r'\s+at\s+|\s+-\s+', parts[0].strip())
                    if len(tc_parts) > 1:
                        current_job['job_title'] = tc_parts[0].strip()
                        current_job['company'] = tc_parts[-1].strip()
                    else:
                        current_job['company'] = tc_parts[0].strip()
            elif current_job:
                desc_lines.append(line)
                
        if current_job:
            current_job['description'] = '\n'.join(desc_lines)
            experience.append(current_job)
            
        return experience

    def extract_education(self, text: str) -> List[Dict[str, Any]]:
        education = []
        lines = text.split('\n')
        
        degree_patterns = r'(B\.?S\.?|M\.?S\.?|Ph\.?D\.?|Bachelor|Master|Doctorate|B\.?A\.?|M\.?A\.?|B\.?Sc|M\.?Sc|B\.?Eng)'
        
        current_edu = {}
        for line in lines:
            line = line.strip()
            if not line:
                continue
                
            degree_match = re.search(degree_patterns, line, re.IGNORECASE)
            if degree_match:
                if current_edu:
                    education.append(current_edu)
                current_edu = {
                    'institution': '',
                    'degree': degree_match.group(0),
                    'field_of_study': line, # Assign whole line as placeholder
                    'start_date': None,
                    'end_date': None,
                    'grade': None
                }
                
                # Check for dates
                date_pattern = r'(\d{4})\s*(?:-|to)?\s*(\d{4}|Present|Current)?'
                date_match = re.search(date_pattern, line, re.IGNORECASE)
                if date_match:
                    current_edu['start_date'] = date_match.group(1)
                    current_edu['end_date'] = date_match.group(2) if date_match.group(2) else date_match.group(1)
                    
            elif current_edu and not current_edu['institution']:
                # Assume next line might be institution if not found
                if len(line.split()) < 10:
                    current_edu['institution'] = line
                    
        if current_edu:
            education.append(current_edu)
            
        return education

    def extract_certifications(self, text: str) -> List[str]:
        certifications = []
        lines = text.split('\n')
        for line in lines:
            line = line.strip()
            # Simple heuristic for certifications
            if line and len(line.split()) < 15 and re.search(r'(certificat|course|aws|azure|gcp|cisco)', line, re.IGNORECASE):
                certifications.append(line)
        return certifications

    def extract_languages(self, text: str) -> List[Dict[str, str]]:
        languages = []
        # Predefined list of common languages
        common_langs = r'\b(English|Spanish|French|German|Chinese|Mandarin|Japanese|Korean|Arabic|Russian|Portuguese|Italian|Hindi|Bengali|Urdu)\b'
        
        for match in re.finditer(common_langs, text, re.IGNORECASE):
            lang = match.group(0).capitalize()
            # Try to find proficiency near the language
            proficiency = "Unknown"
            context = text[max(0, match.start() - 20):min(len(text), match.end() + 20)]
            prof_match = re.search(r'(native|fluent|proficient|intermediate|beginner|basic|bilingual)', context, re.IGNORECASE)
            if prof_match:
                proficiency = prof_match.group(0).capitalize()
                
            # Avoid duplicates
            if not any(l['language'] == lang for l in languages):
                languages.append({'language': lang, 'proficiency': proficiency})
                
        return languages
