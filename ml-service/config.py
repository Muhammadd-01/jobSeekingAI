from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import Optional

class Settings(BaseSettings):
    ML_API_KEY: str
    SUPABASE_URL: Optional[str] = None
    SUPABASE_SERVICE_ROLE_KEY: Optional[str] = None
    MODEL_DIR: str = './models/saved'
    SPACY_MODEL: str = 'en_core_web_sm'
    EMBEDDING_MODEL: str = 'all-MiniLM-L6-v2'
    MAX_FILE_SIZE: int = 10485760
    DEBUG: bool = False

    model_config = SettingsConfigDict(env_file='.env', env_file_encoding='utf-8')

settings = Settings()
