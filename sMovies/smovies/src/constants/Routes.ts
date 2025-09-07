export enum RoutesVariable {
  HOME = "/",
  MOVIES = "/movies",
  TV_SERIES = "/tv-series",
  GENRES = "/genres",
  MOVIE_GENRE = "/movies/genre/:param",
  // http://localhost:5173/movies/genre/12-Adventure
  // /movies/genre/: param = 12-Adventure

  // MOVIE_GENRE = "/movies/:param",
  // http://localhost:5173/movies/genre/12-Adventure
  // :param = /genre/12-Adventure
  TV_GENRE = "/tv-series/genre/:param",
  MOVIES_DETAIL = "/movies/detail/:id",
  TV_DETAIL = "/tv-series/detail/:id",
}
