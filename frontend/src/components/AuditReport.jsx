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
  positive: "#4a7c59",
  negative: "#c0392b",
  warning: "#d4a017",
}

function ScoreBar({ label, score }) {
  const color = score >= 8 ? palette.positive : score >= 6 ? palette.sage : palette.negative
  return (
    <div style={{ marginBottom: "14px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
        <span style={{ fontSize: "13px", color: palette.textMuted, textTransform: "capitalize" }}>
          {label.replace(/_/g, " ")}
        </span>
        <span style={{ fontSize: "13px", fontWeight: 600, color, fontFamily: "'DM Mono'" }}>
          {score}/10
        </span>
      </div>
      <div style={{ background: palette.bgMuted, borderRadius: "99px", height: "5px", overflow: "hidden" }}>
        <div
          className="score-fill"
          style={{
            width: `${score * 10}%`,
            background: `linear-gradient(90deg, ${palette.sageLight}, ${color})`,
            height: "5px",
            borderRadius: "99px",
          }}
        />
      </div>
    </div>
  )
}

function Tag({ text, type }) {
  const styles = {
    positive: { bg: "#edf7ee", color: palette.positive, border: "#c8e6c9" },
    negative: { bg: "#fdecea", color: "#b71c1c", border: "#ffcdd2" },
    neutral: { bg: palette.bgMuted, color: palette.textMuted, border: palette.border },
  }
  const s = styles[type] || styles.neutral
  return (
    <span style={{
      background: s.bg, color: s.color, border: `1px solid ${s.border}`,
      padding: "4px 12px", borderRadius: "99px", fontSize: "12px", fontWeight: 500,
      marginRight: "6px", marginBottom: "8px", display: "inline-block",
    }}>
      {type === "positive" ? "✦ " : type === "negative" ? "✗ " : "· "}{text}
    </span>
  )
}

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

export default function AuditReport({ result, productName, imagePreview }) {
  const audit = result?.audit
  const themes = result?.themes
  if (!audit) return null

  const overallScore = audit.scores?.overall

  return (
    <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

      {/* Score hero */}
      <div style={{
        background: `linear-gradient(135deg, ${palette.sageDark}, ${palette.sage})`,
        borderRadius: "20px", padding: "36px", color: "white",
        display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "24px",
      }}>
        <div>
          <div style={{ fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", opacity: 0.7, marginBottom: "8px" }}>
            Overall Score
          </div>
          <div style={{ fontFamily: "'Playfair Display'", fontSize: "64px", fontWeight: 600, lineHeight: 1 }}>
            {overallScore}<span style={{ fontSize: "24px", opacity: 0.6 }}>/10</span>
          </div>
        </div>
        <div style={{ maxWidth: "480px" }}>
          <div style={{ fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", opacity: 0.7, marginBottom: "8px" }}>
            Executive Summary
          </div>
          <p style={{ fontSize: "15px", lineHeight: 1.6, opacity: 0.95 }}>
            {audit.executive_summary}
          </p>
        </div>
      </div>

      {/* Scores + Themes */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        <Card>
          <SectionLabel>Performance scores</SectionLabel>
          {Object.entries(audit.scores).filter(([k]) => k !== "overall").map(([key, val]) => (
            <ScoreBar key={key} label={key} score={val} />
          ))}
        </Card>

        <Card>
          <SectionLabel>Review themes</SectionLabel>
          {themes && (
            <>
              <div style={{ marginBottom: "16px" }}>
                {themes.positive_themes?.map(t => <Tag key={t} text={t} type="positive" />)}
                {themes.negative_themes?.map(t => <Tag key={t} text={t} type="negative" />)}
                {themes.neutral_themes?.map(t => <Tag key={t} text={t} type="neutral" />)}
              </div>
              <div style={{ display: "flex", gap: "12px", paddingTop: "16px", borderTop: `1px solid ${palette.border}` }}>
                {[
                  { val: `${themes.sentiment_score}/10`, label: "Sentiment" },
                  { val: themes.total_reviews_analyzed, label: "Reviews" },
                  { val: themes.positive_themes?.length || 0, label: "Positive", color: palette.positive },
                  { val: themes.negative_themes?.length || 0, label: "Negative", color: palette.negative },
                ].map(({ val, label, color }) => (
                  <div key={label} style={{ textAlign: "center", flex: 1 }}>
                    <div style={{ fontSize: "22px", fontWeight: 600, color: color || palette.sageDark, fontFamily: "'DM Mono'" }}>
                      {val}
                    </div>
                    <div style={{ fontSize: "11px", color: palette.textLight, marginTop: "2px" }}>{label}</div>
                  </div>
                ))}
              </div>
            </>
          )}
        </Card>
      </div>

      {/* SWOT */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        {[
          { label: "Strengths", key: "strengths", color: palette.positive, icon: "✦", bg: "#edf7ee" },
          { label: "Weaknesses", key: "weaknesses", color: "#b71c1c", icon: "✗", bg: "#fdecea" },
          { label: "Opportunities", key: "opportunities", color: palette.sage, icon: "◈", bg: palette.sagePale },
          { label: "Recommendations", key: "recommendations", color: palette.warning, icon: "→", bg: "#fffbf0" },
        ].map(({ label, key, color, icon, bg }) => (
          <div key={key} style={{ background: bg, border: `1px solid ${color}22`, borderRadius: "16px", padding: "24px" }}>
            <SectionLabel color={color}>{icon} {label}</SectionLabel>
            <ul style={{ paddingLeft: "0", listStyle: "none" }}>
              {audit[key]?.map((item, i) => (
                <li key={i} style={{ fontSize: "13px", color: palette.text, marginBottom: "10px", lineHeight: 1.5, display: "flex", gap: "8px" }}>
                  <span style={{ color, flexShrink: 0, marginTop: "2px" }}>{icon}</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Vision analysis */}
      <Card style={{ borderLeft: `4px solid ${palette.sage}` }}>
        <SectionLabel>🔬 Vision analysis</SectionLabel>
        <p style={{ fontSize: "14px", color: palette.textMuted, lineHeight: 1.8, whiteSpace: "pre-wrap" }}>
          {result.image_analysis}
        </p>
      </Card>

      {/* Product footer */}
      <div style={{
        display: "flex", alignItems: "center", gap: "16px",
        padding: "20px 24px", background: palette.bgMuted,
        borderRadius: "12px", border: `1px solid ${palette.border}`,
      }}>
        {imagePreview && (
          <img src={imagePreview} alt="product" style={{ width: "56px", height: "56px", objectFit: "contain", borderRadius: "8px" }} />
        )}
        <div>
          <div style={{ fontFamily: "'Playfair Display'", fontSize: "16px", fontWeight: 600 }}>{productName}</div>
          <div style={{ fontSize: "12px", color: palette.textLight, marginTop: "2px" }}>Audit generated by ProductAudit AI</div>
        </div>
      </div>
    </div>
  )
}
