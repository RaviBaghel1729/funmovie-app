import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export function MovieSearch({ watchList, setWatchList }) {
  const [movies, setMovies] = useState([]);
  const { msg } = useParams();

  function handleToggleWatchList(movie) {
    setWatchList((prev) => {
      const exists = prev.some((item) => item.id === movie.id);
      return exists
        ? prev.filter((item) => item.id !== movie.id)
        : [...prev, movie];
    });
  }

  useEffect(() => {
    axios
      .get("http://localhost:5173/moviesData.json")
      .then((response) => {
        const target = response.data.filter((item) =>
          item.title.toLowerCase().includes(msg.toLowerCase())
        );
        setMovies(target);
      })
      .catch((err) => console.error(err));
  }, [msg]);

  return (
    <div className="d-flex justify-content-center text-center bg-dark py-3">
      <div className="w-75 d-flex flex-wrap justify-content-center">
        {movies.length === 0 && (
          <h4 className="text-warning">No movies found</h4>
        )}

        {movies.map((movie) => {
          const isInWatchList = watchList.some(
            (item) => item.id === movie.id
          );

          return (
            <div key={movie.id} className="card m-2" style={{ width: "250px" }}>
              <div className="card-header p-0">
                <Link to={`/detail/${movie.id}`}>
                  <img
                    src={`/${movie.poster}`}
                    className="card-img"
                    style={{ height: "270px", objectFit: "cover" }}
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
                  className={`btn w-100 ${
                    isInWatchList ? "btn-warning" : "btn-danger"
                  }`}
                  onClick={() => handleToggleWatchList(movie)}
                >
                  {isInWatchList
                    ? "Remove from WatchList"
                    : "Add to WatchList"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
