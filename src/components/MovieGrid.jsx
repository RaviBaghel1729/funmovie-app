import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export function MovieGrid({ watchList, setWatchList }) {
  const [movies, setMovies] = useState([]);

  function handleToggleWatchList(movie) {
    setWatchList((prev) => {
      const exists = prev.some((item) => item.id === movie.id);
      if (exists) {
        return prev.filter((item) => item.id !== movie.id);
      } else {
        return [...prev, movie];
      }
    });
  }

  useEffect(() => {
    axios
      .get("moviesData.json")
      .then((response) => setMovies(response.data));
  }, []);

  return (
    <div className="d-flex justify-content-center text-center bg-dark">
      <div className="w-75 d-flex flex-wrap">
        {movies.map((movie) => {
          // ✅ IMPORTANT: check per movie
          const isInWatchList = watchList.some(
            (item) => item.id === movie.id
          );

          return (
            <div
              className="card m-2 "
              style={{ width: "250px"}}
              key={movie.id}
            >
              <div className="card-header">
                <Link to={`detail/${movie.id}`}>
                  <img
                    src={movie.poster}
                    className="card-img"
                    style={{ height: "270px", width: "220px" }}
                    alt={movie.title}
                  />
                </Link>
              </div>

              <div className="card-body " >
                <dl>
                  <dd className="fw-bolder">
                    {movie.title} - {movie.year}
                  </dd>
                  <dd className="fw-bolder">{movie.rating} ⭐</dd>
                </dl>
              </div>

              <div className="card-footer">
                <button className={`btn w-100 ${isInWatchList ? "btn-warning" : "btn-danger"}`}
                  onClick={() => handleToggleWatchList(movie)}>
                  {isInWatchList? "Remove from WatchList": "Add to WatchList"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
