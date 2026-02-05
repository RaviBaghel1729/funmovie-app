import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { MovieHeader } from "./MovieHeader";
import { MovieGrid } from "./MovieGrid";
import { MovieDetail } from "./movieDetail";
import { MovieSearch } from "./movieSearch";
import { MovieFilter } from "./MovieFilter";
import { MovieWatchList } from "./movieWatchList";
import { MovieFooter } from "./movieFooter";

export function MovieIndex() {
  const [watchList, setWatchList] = useState([]);

  return (
    <div className="bg-dark">
      <BrowserRouter>
        <MovieHeader watchList={watchList} />

        <Routes>
          <Route
            path="/"
            element={
              <MovieGrid
                watchList={watchList}
                setWatchList={setWatchList}
              />
            }
          />

          <Route
            path="/detail/:id"
            element={
              <MovieDetail
                watchList={watchList}
                setWatchList={setWatchList}
              />
            }
          />

          <Route
            path="/search/:msg"
            element={
              <MovieSearch
                watchList={watchList}
                setWatchList={setWatchList}
              />
            }
          />

          <Route
            path="/filter/:type/:value"
            element={
              <MovieFilter
                watchList={watchList}
                setWatchList={setWatchList}
              />
            }
          />

          <Route
            path="/watchlist"
            element={
              <MovieWatchList
                watchList={watchList}
                setWatchList={setWatchList}
              />
            }
          />

          <Route
            path="*"
            element={
              <MovieGrid
                watchList={watchList}
                setWatchList={setWatchList}
              />
            }
          />
        </Routes>
      </BrowserRouter>

      <MovieFooter />
    </div>
  );
}
