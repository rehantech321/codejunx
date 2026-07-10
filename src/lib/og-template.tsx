export function BrandOgImage({
  title = "Real Projects. Real Code. Ship Faster.",
  subtitle = "Buy Next.js, MERN & Flutter source code — or hire our dev team",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #1B202C 0%, #252B3B 60%, #1B202C 100%)",
        position: "relative",
        padding: 60,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -120,
          left: "50%",
          transform: "translateX(-50%)",
          width: 560,
          height: 560,
          borderRadius: "50%",
          background: "rgba(46,230,214,0.22)",
          filter: "blur(10px)",
          display: "flex",
        }}
      />
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div
          style={{
            width: 84,
            height: 84,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: "rotate(45deg)",
            background: "#2E3547",
            border: "3px solid #2EE6D6",
            borderRadius: 18,
          }}
        >
          <span style={{ transform: "rotate(-45deg)", fontSize: 34, fontWeight: 700, color: "#2EE6D6" }}>
            {"{}"}
          </span>
        </div>
        <span style={{ fontSize: 78, fontWeight: 800, color: "#FFFFFF", letterSpacing: -1 }}>
          CODE<span style={{ color: "#2EE6D6" }}>JUNX</span>
        </span>
      </div>
      <span
        style={{
          marginTop: 28,
          fontSize: title.length > 40 ? 34 : 40,
          fontWeight: 700,
          color: "#FFFFFF",
          textAlign: "center",
          maxWidth: 980,
        }}
      >
        {title}
      </span>
      <span style={{ marginTop: 18, fontSize: 26, color: "#8B93A0", textAlign: "center", maxWidth: 900 }}>
        {subtitle}
      </span>
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: 8,
          background: "linear-gradient(90deg, transparent, #2EE6D6, transparent)",
          display: "flex",
        }}
      />
    </div>
  );
}
