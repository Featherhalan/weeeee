import type { Metadata } from "next";
import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata: Metadata = {
  title: "Featherbx.lol - Premium Anime Discovery",
  description: "A visually stunning lightweight anime platform. Discover the latest trending anime on Featherbx.lol.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        
        <footer style={{ borderTop: "1px solid var(--glass-border)", padding: "2rem 0", marginTop: "4rem", textAlign: "center", color: "rgba(255,255,255,0.5)"}}>
            <small>Copyright © {new Date().getFullYear()}, Featherbx.lol. All Rights Reserved*</small>
        </footer>
      </body>
    </html>
  );
}
