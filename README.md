# JobSeeking AI

An AI-powered mobile application that helps users find relevant jobs based on their CV and prepares job applications for them.

## Architecture

```
jobSeeking_AI/
├── mobile/          # React Native (Expo) mobile app
├── backend/         # Supabase configuration, migrations, Edge Functions
├── ml-service/      # Python ML service (FastAPI)
└── docs/            # Documentation
```

## Tech Stack

### Mobile
- React Native + Expo SDK
- TypeScript (strict mode)
- Expo Router (file-based routing)
- NativeWind v4 (Tailwind CSS)
- TanStack Query v5
- Zustand
- React Hook Form + Zod

### Backend
- Supabase (Auth, PostgreSQL, Storage, Edge Functions, RLS)

### ML/AI
- Python + FastAPI
- spaCy (NER)
- sentence-transformers (embeddings)
- XGBoost / LightGBM (matching/ranking)
- PyMuPDF (PDF parsing)
- scikit-learn

## Getting Started

### Prerequisites
- Node.js >= 18
- Python >= 3.10
- npm
- Expo Go app on your phone (for testing)
- Supabase account (free tier)

### 1. Mobile App
```bash
cd mobile
npm install
npx expo start
```

### 2. ML Service
```bash
cd ml-service
python -m venv venv
venv\\Scripts\\activate  # Windows
pip install -r requirements.txt
python -m spacy download en_core_web_sm
uvicorn app:app --reload --port 8000
```

### 3. Supabase
1. Create a project at https://supabase.com
2. Run the migrations in `backend/supabase/migrations/` in order
3. Copy your project URL and anon key to `mobile/.env`

## Environment Variables

### Mobile (`mobile/.env`)
```
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### ML Service (`ml-service/.env`)
```
ML_API_KEY=your-secret-key
```

## License

Private - All rights reserved.
