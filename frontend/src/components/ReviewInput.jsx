const palette = {
  bgMuted: "#eef2ee",
  text: "#1e2d1f",
  textLight: "#9aaa9b",
  border: "#d4e0d5",
}

export default function ReviewInput({ value, onChange }) {
  return (
    <div>
      <div style={{ fontSize: "12px", color: palette.textLight, marginBottom: "12px" }}>
        Paste reviews separated by new lines or periods. More reviews = better analysis.
      </div>
      <textarea
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={
          "Great sound quality, comfortable fit.\nBattery life could be better.\nWorth the price, would recommend.\nNoise cancellation is excellent."
        }
        style={{
          width: "100%",
          height: "220px",
          background: palette.bgMuted,
          border: `1px solid ${palette.border}`,
          borderRadius: "10px",
          padding: "12px 14px",
          color: palette.text,
          fontSize: "13px",
          resize: "vertical",
          lineHeight: 1.7,
          fontFamily: "inherit",
        }}
      />
    </div>
  )
}
