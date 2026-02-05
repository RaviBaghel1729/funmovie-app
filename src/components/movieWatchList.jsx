import { Link } from "react-router-dom";

export function MovieWatchList({ watchList, setWatchList }) {

  function handleRemoveClick(id) {
    setWatchList(prev =>
      prev.filter(movie => movie.id !== id)
    );
  }

  return (
    <div className="bg-dark container text-center py-4">
      <h2 className="text-white mb-4">My Watch List 🍿</h2>

      {watchList.length === 0 && (
        <p className="text-warning fs-5">
          Your watchlist is empty. Start adding movies 🎬
        </p>
      )}

      <div className="d-flex flex-wrap justify-content-center">
        {watchList.map(movie => (
          <div
            className="card m-2"
            style={{ width: "250px" }}
            key={movie.id}
          >
            <div className="card-header">
              <Link to={`/detail/${movie.id}`}>
                <img
                  src={movie.poster}
                  className="card-img"
                  style={{ height: "270px", width: "220px" }}
                  alt={movie.title}
                />
              </Link>
            </div>

            <div className="card-body">
              <p className="fw-bolder">
                {movie.title} - {movie.year}
              </p>
              <p className="fw-bolder">{movie.rating} ⭐</p>
            </div>

            <div className="card-footer">
              <button
                className="btn btn-warning w-100"
                onClick={() => handleRemoveClick(movie.id)}
              >
                Remove from WatchList
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
