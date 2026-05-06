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

export default function UploadSection({ image, imagePreview, onImageChange, dragOver, onDragOver, onDragLeave, onDrop }) {
  return (
    <div>
      <div style={{ fontSize: "12px", color: palette.textMuted, marginBottom: "10px", fontWeight: 500 }}>
        Product image
      </div>
      <label
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        style={{
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          border: `2px dashed ${dragOver ? palette.sage : palette.sageLight}`,
          borderRadius: "12px", padding: "24px", cursor: "pointer", minHeight: "180px",
          background: dragOver ? palette.sagePale : palette.bgMuted,
          transition: "all 0.2s ease"
        }}
      >
        <input
          type="file"
          accept="image/*"
          onChange={e => onImageChange(e.target.files[0])}
          style={{ display: "none" }}
        />
        {imagePreview ? (
          <img
            src={imagePreview}
            alt="preview"
            style={{ maxHeight: "150px", maxWidth: "100%", borderRadius: "8px", objectFit: "contain" }}
          />
        ) : (
          <>
            <div style={{ fontSize: "28px", marginBottom: "8px" }}>🖼️</div>
            <div style={{ fontSize: "13px", color: palette.textMuted, textAlign: "center" }}>
              Drop image here or click to upload<br />
              <span style={{ fontSize: "11px", color: palette.textLight }}>JPG, PNG, WEBP</span>
            </div>
          </>
        )}
      </label>
    </div>
  )
}
