export interface IParams {
  type?: string;
  page?: number;
  id?: string;
  query?: string;
  genresID?: string;
}

// https://smovie-be.vercel.app/api/   movies/list?page=2&type=popular
// https://smovie-be.vercel.app/api/   tv/list?page=2&type=popular

const getUrl = (endpoint: string, params: IParams): string => {
  let url = `https://smovie-be.vercel.app/api/${endpoint}/`;
  if (Object.keys(params).length !== 0) {
    url = url + "?";
    Object.keys(params).forEach((key: string, index: number) => {
      if (index !== 0) {
        url = url + `&${key}=${params[key as keyof typeof params]}`;
      } else {
        url = url + `${key}=${params[key as keyof typeof params]}`;
      }
    });
  }
  return url;
};

export const get = async (endpoint: string, params: IParams = {}) => {
  try {
    const url = getUrl(endpoint, params);
    const options = {
      method: "GET",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      }, 
    };
    const response = await fetch(url, options);
    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

// https://smusic-be.vercel.app/api/ updateCurrentMusic?youtubeId=jD9dr2ZRm9A&playlistId=636c08d4d52dece13db4ecc0
// https://smusic-be.vercel.app/api/ stream ?id=jD9dr2ZRm9A&device=android

/*

*/