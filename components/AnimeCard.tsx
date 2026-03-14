import Image from "next/image";
import { Anime } from "../lib/anilist";
import { Star, PlayCircle } from "lucide-react";

export default function AnimeCard({ anime }: { anime: Anime }) {
  const title = anime.title.english || anime.title.romaji || anime.title.native;

  return (
    <div className="anime-card">
      <div style={{ position: "relative", width: "100%", aspectRatio: "2/3" }}>
        <Image 
          src={anime.coverImage.extraLarge || anime.coverImage.large} 
          alt={title} 
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
          style={{ objectFit: "cover", borderRadius: "12px" }}
        />
        
        {/* Overlay Gradients */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to top, rgba(9, 9, 11, 0.9) 0%, rgba(9, 9, 11, 0) 50%)",
          borderRadius: "12px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "1rem",
        }}>
           
           <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)", padding: "4px 8px", borderRadius: "8px", width: "fit-content", marginBottom: "auto" }}>
             <span style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "0.85rem", fontWeight: "bold", color: "#fbbf24" }}>
                <Star size={14} fill="#fbbf24" />
                {anime.averageScore ? (anime.averageScore / 10).toFixed(1) : "N/A"}
             </span>
           </div>

           <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "6px" }}>
             {anime.episodes && (
                <span style={{ fontSize: "0.75rem", background: "rgba(139, 92, 246, 0.2)", color: "var(--pink-variant-3)", padding: "2px 6px", borderRadius: "4px", border: "1px solid var(--glass-border)" }}>
                  EP {anime.episodes}
                </span>
             )}
             <span style={{ fontSize: "0.75rem", background: "rgba(255, 255, 255, 0.1)", color: "rgba(255,255,255,0.8)", padding: "2px 6px", borderRadius: "4px" }}>
                {anime.status === "RELEASING" ? "Airing" : "Completed"}
             </span>
           </div>
           
           <h3 className="anime-title">{title}</h3>
        </div>

        {/* Hover Play Button */}
        <div 
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: 0,
            background: "rgba(76, 29, 149, 0.3)",
            backdropFilter: "blur(2px)",
            borderRadius: "12px",
            transition: "opacity 0.3s ease"
          }}
          className="play-overlay"
          onMouseOver={(e) => e.currentTarget.style.opacity = "1"}
          onMouseOut={(e) => e.currentTarget.style.opacity = "0"}
        >
          <PlayCircle size={48} color="white" strokeWidth={1.5} />
        </div>
      </div>
    </div>
  );
}
