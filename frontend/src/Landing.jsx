import { useNavigate } from "react-router-dom"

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
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: ${palette.bg}; font-family: 'DM Sans', sans-serif; }

  .hero-fade { animation: heroFade 0.8s ease forwards; }
  .hero-fade-delay { animation: heroFade 0.8s ease 0.2s forwards; opacity: 0; }
  .hero-fade-delay2 { animation: heroFade 0.8s ease 0.4s forwards; opacity: 0; }
  .hero-fade-delay3 { animation: heroFade 0.8s ease 0.6s forwards; opacity: 0; }

  @keyframes heroFade {
    from { opacity: 0; transform: translateY(16px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .feature-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 40px rgba(74,117,83,0.12);
    border-color: ${palette.sageLight} !important;
  }
  .feature-card { transition: all 0.25s ease; }

  .cta-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(74,117,83,0.35) !important; }
  .cta-btn { transition: all 0.2s ease; }

  .step-line::after {
    content: '';
    position: absolute;
    top: 20px;
    left: calc(50% + 20px);
    width: calc(100% - 40px);
    height: 1px;
    background: ${palette.sageLight};
  }
  .step-line:last-child::after { display: none; }

  .tag-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 12px;
    border-radius: 99px;
    font-size: 12px;
    font-weight: 500;
    background: ${palette.sagePale};
    color: ${palette.sageDark};
    border: 1px solid ${palette.sageLight};
  }

  .nav-link { color: ${palette.textMuted}; text-decoration: none; font-size: 14px; transition: color 0.15s; }
  .nav-link:hover { color: ${palette.sageDark}; }
`

const features = [
  {
    icon: "🖼️",
    title: "Vision AI analysis",
    desc: "Upload any product image. Our vision model analyzes packaging, design quality, and first impressions — just like a real customer would."
  },
  {
    icon: "💬",
    title: "Review clustering",
    desc: "Paste customer reviews and watch NLP cluster them into positive, negative, and neutral themes instantly."
  },
  {
    icon: "📊",
    title: "Brand audit report",
    desc: "Get a brutally honest SWOT analysis with scored metrics across quality, satisfaction, perception, and value."
  },
  {
    icon: "⚡",
    title: "Instant results",
    desc: "Powered by Groq's ultra-fast inference — full multi-modal analysis in under 30 seconds."
  },
]

const steps = [
  { num: "01", label: "Upload image", desc: "Drop your product photo" },
  { num: "02", label: "Paste reviews", desc: "Add customer feedback" },
  { num: "03", label: "Generate audit", desc: "AI analyzes everything" },
  { num: "04", label: "Get insights", desc: "Scores, themes & SWOT" },
]

const metrics = [
  { value: "4", label: "AI models working together" },
  { value: "<30s", label: "Full analysis time" },
  { value: "5", label: "Scored dimensions" },
  { value: "∞", label: "Products you can audit" },
]

export default function Landing() {
  const navigate = useNavigate()

  return (
    <>
      <style>{css}</style>

      {/* Nav */}
      <nav style={{
        background: palette.bgCard, borderBottom: `1px solid ${palette.border}`,
        padding: "0 48px", height: "64px", display: "flex",
        alignItems: "center", justifyContent: "space-between",
        position: "sticky", top: 0, zIndex: 100
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "32px", height: "32px", borderRadius: "8px",
            background: `linear-gradient(135deg, ${palette.sageLight}, ${palette.sage})`,
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px"
          }}>🌿</div>
          <span style={{ fontFamily: "'Playfair Display'", fontWeight: 600, fontSize: "16px", color: palette.text }}>
            ProductAudit
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
          <a href="#features" className="nav-link">Features</a>
          <a href="#how" className="nav-link">How it works</a>
          <button
            className="cta-btn"
            onClick={() => navigate("/analyze")}
            style={{
              padding: "8px 20px", background: palette.sageDark, color: "white",
              border: "none", borderRadius: "8px", fontSize: "14px",
              fontWeight: 500, cursor: "pointer"
            }}
          >
            Try it free →
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        maxWidth: "1080px", margin: "0 auto", padding: "96px 24px 80px",
        textAlign: "center"
      }}>
        <div className="hero-fade" style={{ marginBottom: "20px" }}>
          <span className="tag-pill">🌿 Multi-modal AI · Vision + NLP</span>
        </div>

        <h1 className="hero-fade-delay" style={{
          fontFamily: "'Playfair Display'", fontSize: "clamp(40px, 6vw, 72px)",
          fontWeight: 700, color: palette.text, lineHeight: 1.1,
          marginBottom: "24px", letterSpacing: "-0.02em"
        }}>
          Know exactly what your<br />
          <em style={{ color: palette.sage }}>customers really think.</em>
        </h1>

        <p className="hero-fade-delay2" style={{
          color: palette.textMuted, fontSize: "18px", maxWidth: "520px",
          margin: "0 auto 40px", lineHeight: 1.7
        }}>
          Upload a product image and customer reviews. Get a brutally honest AI-powered brand audit in under 30 seconds.
        </p>

        <div className="hero-fade-delay3" style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
          <button
            className="cta-btn"
            onClick={() => navigate("/analyze")}
            style={{
              padding: "14px 32px",
              background: `linear-gradient(135deg, ${palette.sage}, ${palette.sageDark})`,
              color: "white", border: "none", borderRadius: "12px",
              fontSize: "16px", fontWeight: 600, cursor: "pointer",
              boxShadow: `0 4px 20px ${palette.sageLight}`
            }}
          >
            Start your free audit →
          </button>
          <button
            style={{
              padding: "14px 32px", background: "transparent",
              color: palette.sageDark, border: `1px solid ${palette.sageLight}`,
              borderRadius: "12px", fontSize: "16px", fontWeight: 500,
              cursor: "pointer"
            }}
            onClick={() => document.getElementById("how").scrollIntoView({ behavior: "smooth" })}
          >
            See how it works
          </button>
        </div>
      </section>

      {/* Metrics strip */}
      <section style={{
        background: `linear-gradient(135deg, ${palette.sageDark}, ${palette.sage})`,
        padding: "48px 24px"
      }}>
        <div style={{
          maxWidth: "900px", margin: "0 auto",
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px"
        }}>
          {metrics.map(({ value, label }) => (
            <div key={label} style={{ textAlign: "center", color: "white" }}>
              <div style={{
                fontFamily: "'Playfair Display'", fontSize: "40px",
                fontWeight: 700, marginBottom: "6px"
              }}>{value}</div>
              <div style={{ fontSize: "13px", opacity: 0.75 }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" style={{ maxWidth: "1080px", margin: "0 auto", padding: "96px 24px" }}>
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          <span className="tag-pill" style={{ marginBottom: "16px", display: "inline-flex" }}>Features</span>
          <h2 style={{
            fontFamily: "'Playfair Display'", fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 600, color: palette.text, marginTop: "12px"
          }}>
            Everything you need to understand<br />your product's market position
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
          {features.map(({ icon, title, desc }) => (
            <div
              key={title}
              className="feature-card"
              style={{
                background: palette.bgCard, border: `1px solid ${palette.border}`,
                borderRadius: "16px", padding: "28px"
              }}
            >
              <div style={{
                width: "48px", height: "48px", borderRadius: "12px",
                background: palette.sagePale, display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: "22px", marginBottom: "16px"
              }}>{icon}</div>
              <h3 style={{
                fontFamily: "'Playfair Display'", fontSize: "18px",
                fontWeight: 600, color: palette.text, marginBottom: "8px"
              }}>{title}</h3>
              <p style={{ fontSize: "14px", color: palette.textMuted, lineHeight: 1.7 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" style={{
        background: palette.bgMuted, borderTop: `1px solid ${palette.border}`,
        borderBottom: `1px solid ${palette.border}`, padding: "96px 24px"
      }}>
        <div style={{ maxWidth: "1080px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <span className="tag-pill" style={{ marginBottom: "16px", display: "inline-flex" }}>How it works</span>
            <h2 style={{
              fontFamily: "'Playfair Display'", fontSize: "clamp(28px, 4vw, 44px)",
              fontWeight: 600, color: palette.text, marginTop: "12px"
            }}>
              From product to insights<br />in four simple steps
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px" }}>
            {steps.map(({ num, label, desc }, i) => (
              <div key={num} className="step-line" style={{ textAlign: "center", position: "relative" }}>
                <div style={{
                  width: "40px", height: "40px", borderRadius: "50%",
                  background: `linear-gradient(135deg, ${palette.sageLight}, ${palette.sage})`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 16px", color: "white",
                  fontFamily: "'DM Mono'", fontSize: "13px", fontWeight: 500
                }}>{num}</div>
                <h4 style={{
                  fontFamily: "'Playfair Display'", fontSize: "16px",
                  fontWeight: 600, color: palette.text, marginBottom: "6px"
                }}>{label}</h4>
                <p style={{ fontSize: "13px", color: palette.textMuted }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section style={{ maxWidth: "720px", margin: "0 auto", padding: "96px 24px", textAlign: "center" }}>
        <div style={{
          background: `linear-gradient(135deg, ${palette.sageDark}, ${palette.sage})`,
          borderRadius: "24px", padding: "56px 48px", color: "white"
        }}>
          <h2 style={{
            fontFamily: "'Playfair Display'", fontSize: "clamp(28px, 4vw, 40px)",
            fontWeight: 600, marginBottom: "16px", lineHeight: 1.2
          }}>
            Ready to hear what your<br />customers <em>really</em> think?
          </h2>
          <p style={{ opacity: 0.8, fontSize: "15px", marginBottom: "32px", lineHeight: 1.6 }}>
            No signup required. Just upload, analyze, and get actionable insights instantly.
          </p>
          <button
            className="cta-btn"
            onClick={() => navigate("/analyze")}
            style={{
              padding: "16px 40px", background: "white",
              color: palette.sageDark, border: "none", borderRadius: "12px",
              fontSize: "16px", fontWeight: 600, cursor: "pointer"
            }}
          >
            Start free audit →
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: `1px solid ${palette.border}`, padding: "24px 48px",
        display: "flex", alignItems: "center", justifyContent: "space-between"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "16px" }}>🌿</span>
          <span style={{ fontFamily: "'Playfair Display'", fontSize: "14px", color: palette.textMuted }}>
            ProductAudit AI
          </span>
        </div>
        <div style={{ fontSize: "12px", color: palette.textLight }}>
          Built with React · FastAPI · Groq Vision · LLaMA
        </div>
      </footer>
    </>
  )
}
