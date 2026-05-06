import { useState } from "react"
import axios from "axios"
import UploadSection from "./components/UploadSection"
import ReviewInput from "./components/ReviewInput"
import AuditReport from "./components/AuditReport"

const API = import.meta.env.VITE_API_URL || "http://localhost:8000"

const palette = {
  bg: "#f4f7f4",
  bgCard: "#ffffff",
  bgMuted: "#eef2ee",
  sage: "#7a9e7e",
  sageDark: "#4e7553",
  sageLight: "#c8dbc9",
  sagePale: "#e8f0e8",
  text: "#1e2d1f",
  textMuted: "#6b7f6c",
  textLight: "#9aaa9b",
  border: "#d4e0d5",
}

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: ${palette.bg};
    color: ${palette.text};
    font-family: 'DM Sans', sans-serif;
    min-height: 100vh;
  }

  input, textarea, button { font-family: inherit; }

  .fade-in { animation: fadeIn 0.5s ease forwards; }

  @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }

  .score-fill { transition: width 1.2s cubic-bezier(0.16, 1, 0.3, 1); }

  input:focus, textarea:focus {
    outline: none;
    border-color: ${palette.sage} !important;
    box-shadow: 0 0 0 3px ${palette.sagePale};
  }

  button:hover { transform: translateY(-1px); }
  button:active { transform: translateY(0); }
  button { transition: all 0.15s ease; }

  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: ${palette.bgMuted}; }
  ::-webkit-scrollbar-thumb { background: ${palette.sageLight}; border-radius: 99px; }
`

function SectionLabel({ children, color = palette.sage }) {
  return (
    <div style={{
      fontSize: "10px", fontWeight: 600, letterSpacing: "0.12em",
      textTransform: "uppercase", color, marginBottom: "16px",
      display: "flex", alignItems: "center", gap: "8px",
    }}>
      <div style={{ width: "16px", height: "1px", background: color }} />
      {children}
    </div>
  )
}

function Card({ children, style = {} }) {
  return (
    <div style={{
      background: palette.bgCard,
      border: `1px solid ${palette.border}`,
      borderRadius: "16px",
      padding: "28px",
      ...style,
    }}>
      {children}
    </div>
  )
}

export default function App() {
  const [productName, setProductName] = useState("")
  const [reviews, setReviews] = useState("")
  const [image, setImage] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [dragOver, setDragOver] = useState(false)

  const handleImage = (file) => {
    if (!file) return
    setImage(file)
    setImagePreview(URL.createObjectURL(file))
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith("image/")) handleImage(file)
  }

  const handleSubmit = async () => {
    if (!productName || !reviews || !image) {
      setError("Please fill in all fields and upload a product image.")
      return
    }
    setError(null)
    setLoading(true)
    setResult(null)
    try {
      const form = new FormData()
      form.append("product_name", productName)
      form.append("reviews", reviews)
      form.append("image", image)
      const res = await axios.post(`${API}/analyze`, form)
      setResult(res.data)
    } catch {
      setError("Analysis failed. Please check your backend is running and try again.")
    }
    setLoading(false)
  }

  return (
    <>
      <style>{css}</style>

      {/* Header */}
      <header style={{
        background: palette.bgCard,
        borderBottom: `1px solid ${palette.border}`,
        padding: "0 48px",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "32px", height: "32px", borderRadius: "8px",
            background: `linear-gradient(135deg, ${palette.sageLight}, ${palette.sage})`,
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px",
          }}>🌿</div>
          <div>
            <div style={{ fontFamily: "'Playfair Display'", fontWeight: 600, fontSize: "16px", color: palette.text, lineHeight: 1 }}>
              ProductAudit
            </div>
            <div style={{ fontSize: "10px", color: palette.textLight, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              AI Brand Analyzer
            </div>
          </div>
        </div>
        <div style={{
          fontSize: "12px", color: palette.textMuted, background: palette.sagePale,
          padding: "6px 14px", borderRadius: "99px", border: `1px solid ${palette.sageLight}`,
        }}>
          Multi-modal · Vision + NLP
        </div>
      </header>

      <main style={{ maxWidth: "1080px", margin: "0 auto", padding: "48px 24px" }}>

        {/* Hero */}
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <h1 style={{
            fontFamily: "'Playfair Display'", fontSize: "clamp(32px, 5vw, 52px)",
            fontWeight: 600, color: palette.text, lineHeight: 1.15, marginBottom: "12px",
          }}>
            Honest product audits,<br />
            <em style={{ color: palette.sage }}>powered by vision AI.</em>
          </h1>
          <p style={{ color: palette.textMuted, fontSize: "15px", maxWidth: "480px", margin: "0 auto", lineHeight: 1.6 }}>
            Upload a product image and customer reviews. Get a brutally honest brand audit with scores, themes, and recommendations.
          </p>
        </div>

        {/* Input grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }}>
          <Card>
            <SectionLabel>Product details</SectionLabel>
            <input
              value={productName}
              onChange={e => setProductName(e.target.value)}
              placeholder="e.g. Apple AirPods Pro (2nd Gen)"
              style={{
                width: "100%", background: palette.bgMuted, border: `1px solid ${palette.border}`,
                borderRadius: "10px", padding: "11px 14px", color: palette.text,
                fontSize: "14px", marginBottom: "20px",
              }}
            />
            <UploadSection
              image={image}
              imagePreview={imagePreview}
              onImageChange={handleImage}
              dragOver={dragOver}
              onDragOver={e => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
            />
          </Card>

          <Card>
            <SectionLabel>Customer reviews</SectionLabel>
            <ReviewInput value={reviews} onChange={setReviews} />
          </Card>
        </div>

        {error && (
          <div style={{
            background: "#fdecea", border: "1px solid #ffcdd2", borderRadius: "10px",
            padding: "12px 16px", color: "#b71c1c", marginBottom: "16px", fontSize: "13px",
          }}>
            ⚠️ {error}
          </div>
        )}

        {/* CTA Button */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{
            width: "100%", padding: "16px", marginBottom: "48px",
            background: loading ? palette.sageLight : `linear-gradient(135deg, ${palette.sage}, ${palette.sageDark})`,
            color: "white", border: "none", borderRadius: "12px",
            fontSize: "15px", fontWeight: 600, cursor: loading ? "not-allowed" : "pointer",
            boxShadow: loading ? "none" : `0 4px 20px ${palette.sageLight}`,
            display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
          }}
        >
          {loading ? (
            <>
              <span>🌿</span> Analyzing image, clustering reviews, generating audit…
            </>
          ) : (
            <> 🔍 Generate product audit</>
          )}
        </button>

        {/* Results */}
        {result && (
          <AuditReport result={result} productName={productName} imagePreview={imagePreview} />
        )}
      </main>
    </>
  )
}
