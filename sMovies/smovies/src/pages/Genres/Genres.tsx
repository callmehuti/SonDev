import React, { useContext, useEffect, useState } from "react";
import styles from "../MoviesTV/movies.module.scss";
import styles2 from "../Genres/genres.module.scss";
import { get } from "../../services";
import { api, type } from "../../constants/APIs";
import { IGenres } from "../../interface/Movie";
import Genre from "../../components/Genre/Genre";
import { loadingContext } from "../../components/Layouts/Layout";

// interface IGenres {
//   id: number;
//   name: string;
// }

export default function Genres() {
  const { setLoading } = useContext(loadingContext);
  const [movies, setMovies] = useState<Array<IGenres>>([]);
  const [tvSeries, setTvSeries] = useState<IGenres[]>([]);

  useEffect(() => {
    // ban api
    const fetch = async () => {
      if (!setLoading) return;
      setLoading((prev) => prev + 1);
      const movieRes = await get(api.getGenres(type.movie));
      const tvRes = await get(api.getGenres(type.tv));
      setLoading((prev) => prev - 1);
      // khi co du lieu luu vao state
      setMovies(movieRes.genres);
      setTvSeries(tvRes.genres);
      // console.log(tvRes);
    };
    fetch();
    // render
  }, []);

  return (
    <div>
      <div className={styles.banner}>
        <h2 className={styles.bannerHeading}>Genres</h2>
      </div>
      <div className={styles.pageContent}>
        {/* movies */}
        <div className={styles.buttonHolder} style={{ display: "block" }}>
          <h3 className={styles2.typeHeading}>Movies</h3>
          <Genre genres={movies} type={"movies"} />
        </div>

        {/* tv-series */}
        <div
          className={styles.buttonHolder}
          style={{ display: "block", marginTop: "50px" }}
        >
          <h3 className={styles2.typeHeading}>TV-Series</h3>
          <Genre genres={tvSeries} type={"tv-series"} />
        </div>
      </div>
    </div>
  );
}
