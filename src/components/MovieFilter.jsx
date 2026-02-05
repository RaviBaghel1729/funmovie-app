import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export function MovieFilter({ watchList, setWatchList }) {
  const { type, value } = useParams();
  const [movies, setMovies] = useState([]);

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
        let target = [];

        switch (type) {
          case "genre":
            target = response.data.filter(
              (item) => item.genre.toLowerCase() === value.toLowerCase()
            );
            break;

          case "rating":
            target = response.data.filter(
              (item) => Math.floor(item.rating) === Number(value)
            );
            break;

          case "year":
            target = response.data.filter(
              (item) => item.year === Number(value)
            );
            break;

          default:
            target = response.data;
        }

        setMovies(target);
      })
      .catch((err) => console.error(err));
  }, [type, value]);

  if (movies.length === 0) {
    return <div className="text-white text-center">No record found</div>;
  }

  return (
    <div className="d-flex justify-content-center text-center bg-dark">
      <div className="w-75 d-flex flex-wrap">
        {movies.map((movie) => {
          const isInWatchList = watchList.some(
            (item) => item.id === movie.id
          );

          return (
            <div className="card m-2" style={{ width: "250px" }} key={movie.id}>
              <div className="card-header">
                <Link to={`/detail/${movie.id}`}>
                  <img
                    src={`/${movie.poster}`}
                    className="card-img"
                    style={{ height: "270px", width: "220px" }}
                    alt={movie.title}
                  />
                </Link>
              </div>

              <div className="card-body">
                <dl>
                  <dd className="fw-bolder">
                    {movie.title} - {movie.year}
                  </dd>
                  <dd className="fw-bolder">{movie.rating} ⭐</dd>
                </dl>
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
