import re

class SectionDetector:
    def __init__(self):
        # Regular expressions to identify common section headers
        self.section_patterns = {
            'summary': r'^(?:SUMMARY|OBJECTIVE|PROFESSIONAL SUMMARY|PROFILE|ABOUT ME)[\s:]*$',
            'education': r'^(?:EDUCATION|ACADEMIC BACKGROUND|ACADEMICS|SCHOLASTIC)[\s:]*$',
            'experience': r'^(?:EXPERIENCE|WORK EXPERIENCE|WORK HISTORY|PROFESSIONAL EXPERIENCE|EMPLOYMENT HISTORY)[\s:]*$',
            'skills': r'^(?:SKILLS|TECHNICAL SKILLS|CORE COMPETENCIES|EXPERTISE|TECHNOLOGIES)[\s:]*$',
            'projects': r'^(?:PROJECTS|PERSONAL PROJECTS|ACADEMIC PROJECTS)[\s:]*$',
            'certifications': r'^(?:CERTIFICATIONS|CERTIFICATES|LICENSES)[\s:]*$',
            'languages': r'^(?:LANGUAGES|LANGUAGE PROFICIENCY)[\s:]*$',
            'references': r'^(?:REFERENCES)[\s:]*$',
            'achievements': r'^(?:ACHIEVEMENTS|AWARDS|HONORS)[\s:]*$'
        }

    def detect_sections(self, text: str) -> dict[str, str]:
        lines = text.split('\n')
        sections = {}
        current_section = 'contact_info' # Assume beginning is contact info
        sections[current_section] = []

        for line in lines:
            line_clean = line.strip().upper()
            line_clean = re.sub(r'[^A-Z\s:]', '', line_clean)
            
            # Check if line matches any section header
            matched_section = None
            for sec_name, pattern in self.section_patterns.items():
                if re.match(pattern, line_clean):
                    matched_section = sec_name
                    break
            
            if matched_section:
                current_section = matched_section
                if current_section not in sections:
                    sections[current_section] = []
            else:
                sections[current_section].append(line)

        # Join the lines back together for each section
        result = {k: '\n'.join(v).strip() for k, v in sections.items() if v}
        return result
