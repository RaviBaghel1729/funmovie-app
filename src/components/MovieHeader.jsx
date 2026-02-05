import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export function MovieHeader({ watchList }) {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  function handleSearchChange(e) {
    setSearch(e.target.value);
  }

  function handleSearchClick() {
    if (search.trim()) {
      navigate(`/search/${search}`);
    }
  }

  function handleChange(e) {
    const { id, value } = e.target;
    if (value !== "-1") {
      navigate(`/filter/${id}/${value}`);
    }
  }

  return (
    <div className="sticky-top  border border-top-0 border-start-0 border-end-0 border-white" style={{top:"-60px"}}>
      <header className="navbar bg-dark p-2 px-4">
        <Link to="/" className="text-decoration-none">
          <div className="text-danger fs-2 fw-bolder">FunMovie 🎬</div>
        </Link>

        <div className="input-group w-25">
          <input
            type="text"
            className="form-control bg-dark text-white border border-danger"
            onChange={handleSearchChange}
            placeholder="Search movies..."
          />
          <button className="btn btn-danger" onClick={handleSearchClick}>
            Search
          </button>
        </div>

        <div className="d-flex gap-3">
          <select
            className="form-select bg-dark text-white border border-danger"
            id="genre"
            onChange={handleChange}
          >
            <option value="-1">Genre</option>
            <option value="horror">Horror</option>
            <option value="action">Action</option>
            <option value="superhero">Superhero</option>
          </select>

          <select
            className="form-select bg-dark text-white border border-danger"
            id="rating"
            onChange={handleChange}
          >
            <option value="-1">Rating</option>
            <option value="6">6</option>
            <option value="7">7</option>
            <option value="8">8</option>
            <option value="9">9</option>
          </select>

          <select
            className="form-select bg-dark text-white border border-danger"
            id="year"
            onChange={handleChange}
          >
            <option value="-1">Year</option>
            <option value="2008">2008</option>
            <option value="2011">2011</option>
            <option value="2013">2013</option>
            <option value="2022">2022</option>
            <option value="2025">2025</option>
          </select>
        </div>

        <Link to="/watchlist">
          <button className="btn btn-danger position-relative">
            WatchList 🎬
            <span
              className="badge bg-warning position-absolute rounded-5 text-dark"
              style={{ top: "-5px", right: "-5px" }}
            >
              {watchList.length}
            </span>
          </button>
        </Link>
      </header>
    </div>
  );
}
