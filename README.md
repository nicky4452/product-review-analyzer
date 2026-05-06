# ProductAudit AI

AI-powered product brand analyzer using vision + NLP. Upload a product image and customer reviews to get a scored audit report with themes and SWOT analysis.

## Stack
- **Frontend**: React + Vite → deploy to **Vercel**
- **Backend**: FastAPI + Groq → deploy to **Render**

---

## Local Setup

### 1. Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env            # Add your GROQ_API_KEY
uvicorn main:app --reload
```

Backend runs at `http://localhost:8000`

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env            # VITE_API_URL=http://localhost:8000
npm run dev
```

Frontend runs at `http://localhost:5173`

---

## Deploy

### Backend → Render

1. Push repo to GitHub
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your GitHub repo
4. Settings:
   - **Root Directory**: `backend`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
5. Add environment variable: `GROQ_API_KEY` = your key
6. Deploy — note the URL (e.g. `https://your-app.onrender.com`)

### Frontend → Vercel

1. Go to [vercel.com](https://vercel.com) → New Project
2. Import your GitHub repo
3. Settings:
   - **Root Directory**: `frontend`
   - **Framework Preset**: Vite
4. Add environment variable: `VITE_API_URL` = your Render backend URL
5. Deploy

---

## Get a Groq API Key

Sign up free at [console.groq.com](https://console.groq.com)
