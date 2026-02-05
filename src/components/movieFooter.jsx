import "./MovieFooter.css";

export function MovieFooter() {
  const posters = [
    "/stree.jpg",
    "/theri.jpg",
    "/dj.jpg",
    "/salaar.jpg",
    "/captainamerica2.jpg",
    "/kaithi.jpg",
    "/pathaan.jpg",
    "/ironman3.jpg",
    "/vikram.jpg",
    "/dhurandhar.jpg",
    "/leo.jpg",
    "/endgame.jpg"
  ];

  return (
    <footer className="movie-footer">
      <div className="poster-grid">
        {posters.map((img, i) => (
          <img key={i} src={img} alt="movie" />
        ))}
      </div>

      <div className="footer-overlay">
        <h2>🎬 FunMovie</h2>
        <p>Unlimited Movies · Watchlist · Trailers</p>
        <p className="small">© 2026 FunMovie</p>
      </div>
    </footer>
  );
}
