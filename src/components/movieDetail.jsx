import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export function MovieDetail({ watchList, setWatchList }) {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  const isInWatchList = movie
    ? watchList.some(item => item.id === movie.id)
    : false;

  function handleToggleWatchList() {
    setWatchList(prev => {
      const exists = prev.some(item => item.id === movie.id);
      return exists
        ? prev.filter(item => item.id !== movie.id)
        : [...prev, movie];
    });
  }

  useEffect(() => {
    axios
      .get("/moviesData.json") 
      .then(response => {
        const target = response.data.find(
          item => item.id === Number(id)
        );
        setMovie(target || null);
      })
      .catch(err => console.error(err));
  }, [id]);

  if (!movie) {
    return (
      <div className="text-center text-white mt-5">
        Loading movie details...
      </div>
    );
  }

  return (
    <div className="bg-dark text-white container mt-4 p-3">
      <div className="row">
        <div className="col-md-7">
          <iframe
            height="470"
            width="100%"
            src={movie.url}
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        <div className="col-md-5 d-flex align-items-center">
          <dl>
            <dd className="fs-4 fw-bold">
              {movie.title} ({movie.year})
            </dd>
            <dd>{movie.duration}</dd>
            <dd>{movie.description}</dd>
            <dd>{movie.genre}</dd>
            <dd>{movie.rating} ⭐</dd>

            <button
              className={`btn mt-3 ${
                isInWatchList ? "btn-warning" : "btn-danger"
              }`}
              onClick={handleToggleWatchList}
            >
              {isInWatchList
                ? "Remove from WatchList"
                : "Add to WatchList"}
            </button>
          </dl>
        </div>
      </div>
    </div>
  );
}
