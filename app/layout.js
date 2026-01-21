import { Press_Start_2P } from "next/font/google";

const pressStart2P = Press_Start_2P({
  subsets: ["latin"],
  weight: "400",
});

export default function RootLayout({ children }) {
  return (
    <html style={{ backgroundColor: "#050505" }}>
      <body
        className={pressStart2P.className}
        style={{ color: "#ffffff", backgroundColor: "#050505", margin: 0 }}
      >
        {children}
      </body>
    </html>
  );
}