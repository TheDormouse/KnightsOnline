import Script from "next/script";

export default function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "960px",
          border: "2px solid #ffffff",
          padding: "24px",
          backgroundColor: "#050505",
          boxShadow: "0 0 0 2px #050505, 0 0 0 3px #ffffff",
        }}
      >
        <Script
          src="https://unpkg.com/@splinetool/viewer@1.12.38/build/spline-viewer.js"
          type="module"
          strategy="afterInteractive"
        />
        <spline-viewer url="https://prod.spline.design/M7IQNbYRXASY6vNA/scene.splinecode"></spline-viewer>
        <p style={{ marginTop: "16px", textAlign: "center" }}>
          coming soon
        </p>
      </div>
    </div>
  );
}