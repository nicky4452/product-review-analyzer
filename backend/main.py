from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from analyzer import analyze_image, cluster_reviews, generate_audit
from dotenv import load_dotenv
load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"status": "running"}

@app.post("/analyze")
async def analyze(
    product_name: str = Form(...),
    reviews: str = Form(...),
    image: UploadFile = File(...)
):
    image_bytes = await image.read()
    image_analysis = analyze_image(image_bytes)
    themes = cluster_reviews(reviews)
    audit = generate_audit(product_name, image_analysis, themes, reviews)
    return {
        "image_analysis": image_analysis,
        "themes": themes,
        "audit": audit
    }

@app.get("/history")
def history():
    return []