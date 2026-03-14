import { fetchTrendingAnime } from "../lib/anilist";
import AnimeCard from "../components/AnimeCard";

// Next.js static rendering optimization
export const revalidate = 3600;

export default async function Home() {
  const trendingAnime = await fetchTrendingAnime();

  return (
    <>
      {/* Hero Section */}
      <section style={{ 
          position: "relative", 
          padding: "6rem 2rem", 
          textAlign: "center",
          overflow: "hidden"
        }}
      >
        <div style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, rgba(124, 58, 237, 0.15) 0%, rgba(9, 9, 11, 0) 70%)",
          zIndex: -1,
          pointerEvents: "none"
        }} />

        <div className="container">
          <h1 style={{ fontSize: "3.5rem", fontWeight: 700, marginBottom: "1rem", lineHeight: 1.1 }}>
            Find your next obsession on <br/>
            <span className="text-gradient">Featherbx.lol</span>
          </h1>
          <p style={{ fontSize: "1.2rem", color: "rgba(255,255,255,0.7)", maxWidth: "600px", margin: "0 auto 2rem auto" }}>
            Ad-free, beautiful, and incredibly fast. Watch your favorite anime in high quality with a premium dark violet aesthetic.
          </p>
          <button className="btn-primary" style={{ fontSize: "1.1rem", padding: "1rem 2rem", borderRadius: "30px" }}>
            Start Watching Now
          </button>
        </div>
      </section>

      {/* Trending Section */}
      <section className="container">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
          <h2 style={{ fontSize: "2rem", fontWeight: 600 }}>
            Trending <span className="text-gradient">Right Now</span>
          </h2>
          <button style={{ background: "transparent", color: "var(--pink-variant-1)", border: "none", fontWeight: 600, cursor: "pointer" }}>
            View All →
          </button>
        </div>
        
        <div className="anime-grid">
          {trendingAnime.length > 0 ? (
             trendingAnime.map((anime) => (
                <AnimeCard key={anime.id} anime={anime} />
             ))
          ) : (
            <p>Failed to load anime. Please try again later.</p>
          )}
        </div>
      </section>
    </>
  );
}
