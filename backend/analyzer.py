import os, base64, json
from groq import Groq
from dotenv import load_dotenv
load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

def safe_parse_json(text: str):
    text = text.strip()
    if "```" in text:
        parts = text.split("```")
        for part in parts:
            if "{" in part:
                text = part
                if text.startswith("json"):
                    text = text[4:]
                break
    start = text.find("{")
    if start == -1:
        return None
    depth = 0
    for i, ch in enumerate(text[start:], start):
        if ch == "{":
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth == 0:
                try:
                    return json.loads(text[start:i+1])
                except:
                    return None
    return None

def analyze_image(image_bytes: bytes) -> str:
    b64 = base64.b64encode(image_bytes).decode("utf-8")
    response = client.chat.completions.create(
        model="meta-llama/llama-4-scout-17b-16e-instruct",
        messages=[{
            "role": "user",
            "content": [
                {
                    "type": "image_url",
                    "image_url": {"url": f"data:image/jpeg;base64,{b64}"}
                },
                {
                    "type": "text",
                    "text": """Analyze this product image professionally. Describe:
1. Product type and category
2. Visual quality and presentation
3. Packaging design (if visible)
4. First impressions a customer would have
5. Any visible issues or strengths
Be specific and professional."""
                }
            ]
        }],
        max_tokens=500
    )
    return response.choices[0].message.content

def cluster_reviews(reviews: str) -> dict:
    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[{
            "role": "user",
            "content": f"""Analyze these product reviews and cluster them into themes.
You MUST return ONLY valid JSON, no explanation, no markdown, no backticks.
Return exactly this structure:
{{"positive_themes": ["theme1", "theme2"], "negative_themes": ["theme1"], "neutral_themes": ["theme1"], "sentiment_score": 7, "total_reviews_analyzed": 5}}

Reviews:
{reviews}"""
        }],
        max_tokens=400
    )
    result = safe_parse_json(response.choices[0].message.content)
    if result:
        return result
    return {
        "positive_themes": ["Good product"],
        "negative_themes": [],
        "neutral_themes": [],
        "sentiment_score": 7,
        "total_reviews_analyzed": 1
    }

def generate_audit(product_name: str, image_analysis: str, themes: dict, reviews: str) -> dict:
    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[{
            "role": "user",
            "content": f"""You are a brutal, honest product consultant. Generate a comprehensive brand audit.
You MUST return ONLY valid JSON, no explanation, no markdown, no backticks.

Product: {product_name}
Image Analysis: {image_analysis}
Review Themes: {json.dumps(themes)}
Raw Reviews: {reviews[:1000]}

Return exactly this structure:
{{"executive_summary": "summary here", "strengths": ["s1", "s2", "s3"], "weaknesses": ["w1", "w2", "w3"], "opportunities": ["o1", "o2"], "recommendations": ["r1", "r2", "r3"], "scores": {{"product_quality": 8, "customer_satisfaction": 7, "brand_perception": 6, "value_for_money": 7, "overall": 7}}}}"""
        }],
        max_tokens=800
    )
    result = safe_parse_json(response.choices[0].message.content)
    if result:
        return result
    return {
        "executive_summary": "Analysis could not be completed.",
        "strengths": [], "weaknesses": [], "opportunities": [], "recommendations": [],
        "scores": {"product_quality": 5, "customer_satisfaction": 5, "brand_perception": 5, "value_for_money": 5, "overall": 5}
    }