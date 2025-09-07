export const api = {
  getList: (type: string) => `${type}/list`,
  getVideo: (type: string) => `${type}/videos`,
  getSearch: (type: string) => `${type}/search`,
  getGenres: (type: string) => `${type}/genres`,
  getDiscover: (type: string) => `${type}/discover`,
  getDetail: (type: string) => `${type}/detail`,
  getCasts: (type: string) => `${type}/credits`,
  getSimilar: (type: string) => `${type}/similar`,
};

export const type = {
  movie: "movie",
  tv: "tv",
}

export enum MovieType {
  POPULAR = "popular",
  TOP_RATED = "top_rated",
  UP_COMMING = "upcoming",
}

// https://smovie-be.vercel.app/api/movies/list?page=2&type=popular
