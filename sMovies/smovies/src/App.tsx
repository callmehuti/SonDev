import { Routes, Route } from "react-router-dom";
import { RoutesVariable } from "./constants/Routes";
import Layout from "./components/Layouts/Layout";
import Movies from "./pages/MoviesTV/Movies";
// import TVSeries from "./pages/TVSeries";
import Genres from "./pages/Genres/Genres";
import Home from "./pages/Home/Home";
import Detail from "./pages/Detail/Detail";

function App() {
  return (
    <div>
      <Routes>
        <Route element={<Layout />}>
          <Route path={RoutesVariable.HOME} element={<Home />} />
          <Route path={RoutesVariable.MOVIES} element={<Movies />} />
          <Route path={RoutesVariable.MOVIE_GENRE} element={<Movies />} />
          <Route path={RoutesVariable.TV_SERIES} element={<Movies />} />
          <Route path={RoutesVariable.TV_GENRE} element={<Movies />} />
          <Route path={RoutesVariable.GENRES} element={<Genres />} />
          <Route path={RoutesVariable.GENRES} element={<Genres />} />
          <Route path={RoutesVariable.MOVIES_DETAIL} element={<Detail />} />
          <Route path={RoutesVariable.TV_DETAIL} element={<Detail />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
