import re
from typing import List, Dict, Any, Optional

SKILLS_DB = {
    "programming_language": [
        "Python", "JavaScript", "TypeScript", "Java", "C#", "C++", "C",
        "Go", "Rust", "Ruby", "PHP", "Swift", "Kotlin", "Dart", "R",
        "Scala", "Perl", "Lua", "Haskell", "Elixir", "Clojure",
        "Objective-C", "MATLAB", "Julia", "Groovy", "Visual Basic",
        "Assembly", "SQL", "HTML", "CSS", "SASS", "LESS"
    ],
    "framework": [
        "React", "React Native", "Angular", "Vue.js", "Svelte", "Next.js",
        "Nuxt.js", "Express.js", "NestJS", "FastAPI", "Django", "Flask",
        "Spring Boot", "Laravel", "Ruby on Rails", "ASP.NET", ".NET",
        "Node.js", "Deno", "Bun", "Expo", "Electron", "Flutter",
        "TensorFlow", "PyTorch", "Keras", "scikit-learn", "Pandas",
        "NumPy", "jQuery", "Bootstrap", "Tailwind CSS", "Material UI",
        "Chakra UI", "Ant Design", "Gatsby", "Remix"
    ],
    "database": [
        "PostgreSQL", "MySQL", "MongoDB", "SQLite", "Redis", "Elasticsearch",
        "DynamoDB", "Cassandra", "CouchDB", "Neo4j", "InfluxDB",
        "MariaDB", "Oracle", "SQL Server", "Firebase", "Supabase",
        "Prisma", "Sequelize", "TypeORM", "Mongoose"
    ],
    "cloud": [
        "AWS", "Azure", "Google Cloud", "GCP", "Heroku", "Vercel",
        "Netlify", "DigitalOcean", "Cloudflare", "Railway",
        "AWS Lambda", "S3", "EC2", "RDS", "CloudFront",
        "Azure Functions", "Google Cloud Functions"
    ],
    "tool": [
        "Docker", "Kubernetes", "Git", "GitHub", "GitLab", "Bitbucket",
        "Jenkins", "CircleCI", "GitHub Actions", "Terraform", "Ansible",
        "Nginx", "Apache", "Linux", "Bash", "PowerShell",
        "Webpack", "Vite", "Babel", "ESLint", "Prettier",
        "Jest", "Mocha", "Cypress", "Playwright", "Selenium",
        "Postman", "Swagger", "GraphQL", "REST", "gRPC",
        "RabbitMQ", "Kafka", "Celery", "Redis Queue",
        "Figma", "Adobe XD", "Sketch", "Photoshop",
        "Jira", "Trello", "Slack", "Notion", "Confluence"
    ],
    "methodology": [
        "Agile", "Scrum", "Kanban", "CI/CD", "DevOps", "TDD",
        "BDD", "Microservices", "REST API", "GraphQL API",
        "Object-Oriented Programming", "Functional Programming",
        "Design Patterns", "SOLID Principles", "Clean Architecture",
        "Domain-Driven Design", "Event-Driven Architecture"
    ],
    "soft_skill": [
        "Leadership", "Communication", "Teamwork", "Problem Solving",
        "Critical Thinking", "Time Management", "Project Management",
        "Mentoring", "Public Speaking", "Technical Writing",
        "Cross-functional Collaboration", "Stakeholder Management"
    ]
}

class SkillTaxonomy:
    def __init__(self):
        self.skills_db = SKILLS_DB
        self._build_lookup()

    def _build_lookup(self):
        self.lookup = {}
        for category, skills in self.skills_db.items():
            for skill in skills:
                # Lowercase for matching
                self.lookup[skill.lower()] = {
                    "name": skill,
                    "category": category
                }

    def normalize_skill(self, skill_name: str) -> str:
        skill_lower = skill_name.lower()
        if skill_lower in self.lookup:
            return self.lookup[skill_lower]["name"]
        return skill_name

    def get_category(self, skill_name: str) -> Optional[str]:
        skill_lower = skill_name.lower()
        if skill_lower in self.lookup:
            return self.lookup[skill_lower]["category"]
        return None

    def match_skills(self, text: str) -> List[Dict[str, Any]]:
        found_skills = []
        text_lower = text.lower()
        
        # Sort skills by length descending to match longer multi-word skills first
        sorted_skills = sorted(self.lookup.keys(), key=len, reverse=True)
        
        for skill_lower in sorted_skills:
            # Escape skill for regex, handling special characters like C++, .NET
            escaped_skill = re.escape(skill_lower)
            # Boundary match. We need to handle special characters at word boundaries.
            # E.g., for C++, \b might not work well since + is not a word character.
            
            # Custom boundary check
            if re.search(r'(?:^|[^a-z0-9_])' + escaped_skill + r'(?:[^a-z0-9_]|$)', text_lower):
                skill_info = self.lookup[skill_lower]
                found_skills.append({
                    "skill_name": skill_info["name"],
                    "skill_category": skill_info["category"],
                    "confidence": 1.0 # High confidence since it's a direct dictionary match
                })
                # Remove the found skill from text to prevent overlapping matches (e.g., "React Native" -> "React")
                text_lower = re.sub(r'(?:^|[^a-z0-9_])' + escaped_skill + r'(?:[^a-z0-9_]|$)', ' ', text_lower)
                
        return found_skills
