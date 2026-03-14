import Link from "next/link";
import { Search, Bell, User } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="glass-nav">
      <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "80px" }}>
        
        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          {/* We'll use a stylized text logo for simplicity and premium feel */}
          <span style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
            Feather<span className="text-gradient">bx.lol</span>
          </span>
        </Link>
        
        {/* Nav Links */}
        <div style={{ display: "flex", gap: "2rem", fontWeight: 500 }}>
          <Link href="/" style={{ opacity: 1, color: "var(--brand-color)"}}>Trending</Link>
          <Link href="/" style={{ opacity: 0.7, transition: "opacity 0.2s" }} onMouseOver={(e) => e.currentTarget.style.opacity = "1"} onMouseOut={(e) => e.currentTarget.style.opacity = "0.7"}>Movies</Link>
          <Link href="/" style={{ opacity: 0.7, transition: "opacity 0.2s" }} onMouseOver={(e) => e.currentTarget.style.opacity = "1"} onMouseOut={(e) => e.currentTarget.style.opacity = "0.7"}>Recent</Link>
        </div>

        {/* User Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
          <Search size={20} style={{ cursor: "pointer", opacity: 0.7 }} />
          <Bell size={20} style={{ cursor: "pointer", opacity: 0.7 }} />
          <button className="btn-primary" style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.5rem 1rem" }}>
            <User size={18} />
            <span>Login</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
