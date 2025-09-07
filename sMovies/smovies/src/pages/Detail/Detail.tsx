import React, { useContext, useEffect, useState } from "react";
import styles from "./detail.module.scss";
import { Link, useParams } from "react-router-dom";
import Genre from "../../components/Genre/Genre";
import { get } from "../../services";
import { api, type } from "../../constants/APIs";
import { IGenres, IMovie } from "../../interface/Movie";
import { getOriginImage } from "../../utils";
import MovieList from "../../components/MovieList/MovieList";
import { loadingContext } from "../../components/Layouts/Layout";

interface IDetail {
  backdrop_path: string;
  genres: IGenres[];
  original_title: string;
  overview: string;
  poster_path: string;
  release_date: string;
  vote_average: number;
  vote_count: number;
}

interface ICasts {
  profile_path: string;
  original_name: string;
}

interface IVideos {
  name: string;
  key: string;
}

export default function Detail() {
  const { setLoading } = useContext(loadingContext);
  const { id } = useParams();
  const [detail, setDetail] = useState<IDetail>({
    backdrop_path: "",
    genres: [],
    original_title: "",
    overview: "",
    poster_path: "",
    release_date: "",
    vote_average: 0,
    vote_count: 0,
  });

  const [casts, setCasts] = useState<ICasts[]>([]);
  const [videos, setVideos] = useState<IVideos[]>([]);
  const [similar, setSimilar] = useState<IMovie[]>([]);

  useEffect(() => {
    // call api
    const fetch = async () => {
      if (!setLoading) return;
      setLoading((prev) => prev + 1);
      const movieDetail = await get(api.getDetail(type.movie), { id });
      const castsInfo = await get(api.getCasts(type.movie), { id });
      const trailerVideo = await get(api.getVideo(type.movie), { id });
      const similarMovie = await get(api.getSimilar(type.movie), { id });
      setLoading((prev) => prev - 1);
      // save to state
      setDetail(movieDetail);
      setCasts(castsInfo.cast.slice(0, 10));
      setVideos(trailerVideo.results);
      setSimilar(similarMovie.results);
    };
    fetch();
  }, [id]);
  // render

  console.log(similar);

  return (
    <div>
      {/* Hero */}
      <div className={styles.detailHero}>
        <div className={styles.overlay}></div>
        <div
          className={styles.movieContainer}
          style={{
            backgroundImage: `url(https://image.tmdb.org/t/p/original${detail?.backdrop_path})`,
          }}
        >
          <div className={styles.movieInfoContainer}>
            <img
              src={`https://image.tmdb.org/t/p/original${detail?.poster_path}`}
              alt="#IMAGE HERE"
              className={styles.moviePoster}
            />
            <div className={styles.movieInfo}>
              <h2 className={styles.movieTitle}>{detail?.original_title}</h2>
              <div>
                <Genre genres={detail.genres} type={"movies"} />
              </div>
              <p className={styles.movieDate}>
                Release date: {detail?.release_date}
              </p>
              <p className={styles.movieOverview}>{detail?.overview}</p>
              <p className={styles.movieRating}>
                Ratings: {detail?.vote_average} ({detail?.vote_count} votes)
              </p>
              <div className={styles.detailBtn}>
                <Link to="/">Watch Now</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Casts */}
      <div className={styles.castsContainer}>
        <h3>Casts</h3>
        <div className={styles.castsItemContainer}>
          {casts.map((cast: ICasts, index: number) => {
            return (
              <div className={styles.castsItem} key={index}>
                <img
                  src={getOriginImage(cast.profile_path)}
                  alt={cast.original_name}
                />
                <p className={styles.castsName}>{cast.original_name}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Trailer */}
      <div className={styles.trailerContainer}>
        <h3>Trailer: </h3>
        <div className={styles.trailersList}>
          {videos.map((video: IVideos, index: number) => {
            return (
              <div key={index}>
                <iframe
                  // 1:1,7
                  width="400"
                  height="245"
                  src={`https://www.youtube.com/embed/${video.key}?si=2qRHMhB1T7B5dbw0`}
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                ></iframe>
                <p className={styles.trailerName}>{video.name}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Similar */}
      <div className={styles.similarContainer}>
        <MovieList
          title={"Similar"}
          url={""}
          route={""}
          movieList={similar}
          isShowBtn={false}
        ></MovieList>
      </div>
    </div>
  );
}
