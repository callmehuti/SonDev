export interface IMovie {
  id: number;
  title: string;
  poster_path: string;
  overview?: string;
  backdrop_path?: string;
  name: string;
}

export interface IGenres {
  id: number;
  name: string;
}