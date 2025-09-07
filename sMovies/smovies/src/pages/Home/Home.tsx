import React, { useContext, useEffect, useState } from "react";
import { Swiper, SwiperSlide, SwiperClass } from "swiper/react";
import styles from "./home.module.scss";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { MovieType, api, type } from "../../constants/APIs";
import { get } from "../../services";
import MovieList from "../../components/MovieList/MovieList";
import { IMovie } from "../../interface/Movie";
import useList from "../../hooks/useList";
import { getOriginImage } from "../../utils";
import { loadingContext } from "../../components/Layouts/Layout";

interface ITrailer {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  trailerList: any;
  currentTrailer: string;
}

export default function Home() {
  // const [heroes, setHeroes] = useState<IMovie[]>([]);
  const { setLoading } = useContext(loadingContext);

  const [trailer, setTrailer] = useState<ITrailer>({
    currentTrailer: "",
    trailerList: {},
  });

  const [currentSlide, setCurrentSlide] = useState(0);

  const activeButton = {
    opacity: 1,
    transform: "translateY(0)",
  };

  const activeImage = {
    transitionDelay: "0.3s, 0.3s",
    transform: "scale(1)",
  };

  // const [movies, setMovies] = useState<{
  //   topRate: IMovie[];
  //   trendingMovies: IMovie[];
  //   trendingTV: IMovie[];
  // }>({
  //   topRate: [],
  //   trendingMovies: [],
  //   trendingTV: [],
  // });

  const [trending, setTrending] = useState<IMovie[]>([]);
  const [trendingMovies, setTrendingMovies] = useState<IMovie[]>([]);
  const [trendingTV, setTrendingTV] = useState<IMovie[]>([]);

  // const [list, setList] = useState(type.movie);
  // const [page, setPage] = useState(1);
  // const [movieType, setMovieType] = useState(MovieType.POPULAR);

  // const args = useMemo(() => ({ list, page, movieType}), [list, page, movieType])

  useList(
    type.movie,
    1,
    MovieType.POPULAR,
    10,
    trending,
    setTrending,
    undefined,
    setLoading
  );
  useList(
    type.movie,
    1,
    MovieType.TOP_RATED,
    10,
    trendingMovies,
    setTrendingMovies,
    undefined,
    setLoading
  );
  useList(
    type.tv,
    1,
    MovieType.POPULAR,
    10,
    trendingTV,
    setTrendingTV,
    undefined,
    setLoading
  );

  useEffect(() => {
    const updateTrailer = async () => {
      if (setLoading) {
        for (const hero of trendingMovies) {
          setLoading((prev) => prev + 1);
          const res = await getVideo(hero.id, hero.title);
          setLoading((prev) => prev - 1);
          if (res?.results.length < 0) continue;
          setTrailer((prevState) => ({
            ...prevState,
            trailerList: {
              ...prevState.trailerList,
              [hero.id]: res.results[0].key,
            },
          }));
        }
      }
    };
    updateTrailer();
  }, [trendingMovies.length]); //

  const showTrailer = async (id: number) => {
    setTrailer({ ...trailer, currentTrailer: trailer.trailerList[id] });
  };

  const closeTrailer = async () => {
    setTrailer({ ...trailer, currentTrailer: "" });
  };

  const getVideo = async (id: number, title: string) => {
    const handleTitle = title.replace(/[\s:]+/g, "-");
    const params = {
      id: `${id}-${handleTitle}`,
    };
    const response = await get(api.getVideo(type.movie), params);
    return response;
  };

  return (
    <>
      <div className={styles.swiperContainer}>
        <Swiper
          slidesPerView={1}
          loop={false}
          pagination={{ clickable: true }}
          onSlideChange={(slide: SwiperClass) =>
            setCurrentSlide(slide.activeIndex)
          }
        >
          {trendingMovies.map((hero: IMovie, index: number) => {
            return (
              <SwiperSlide key={hero.id}>
                <div
                  className={`${styles.heroContainer} test${index}`}
                  style={{
                    backgroundImage: `url(https://image.tmdb.org/t/p/original${hero.backdrop_path})`,
                  }}
                >
                  <div className={styles.overlay}></div>
                  <div className={styles.gradientOverlay}></div>
                  <div className={styles.heroWrapper}>
                    {/* Left-side Hero */}
                    <div className={styles.heroInfo}>
                      <h3 className={styles.heroTitle}>{hero.title}</h3>
                      <p
                        className={styles.heroOverview}
                        style={currentSlide === index ? activeButton : {}}
                      >
                        {hero.overview}
                      </p>
                      <div className={styles.heroButtonsContainer}>
                        <button
                          className={styles.heroMainButton}
                          style={currentSlide === index ? activeButton : {}}
                        >
                          Watch Now
                        </button>
                        <button
                          className={`${styles.heroButton} ${
                            !trailer.trailerList[hero.id] ? styles.disabled : ""
                          }`}
                          style={currentSlide === index ? activeButton : {}}
                          onClick={() =>
                            trailer.trailerList[hero.id]
                              ? showTrailer(hero.id)
                              : null
                          }
                        >
                          Watch Trailer
                        </button>
                      </div>
                    </div>

                    {/* Right-side Hero */}
                    <div className={styles.heroPoster}>
                      <img
                        className={styles.heroPosterImg}
                        src={getOriginImage(hero.poster_path)}
                        // src={`https://image.tmdb.org/t/p/w500${hero.poster_path}`}
                        style={currentSlide === index ? activeImage : {}}
                        alt="Movie Poster"
                      />
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
        {trailer.currentTrailer ? (
          <div className={styles.popupVideo}>
            <div className={styles.video}>
              <button onClick={closeTrailer}>X</button>
              <iframe
                width="400"
                height="300"
                src={`https://www.youtube.com/embed/${trailer.currentTrailer}`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        ) : null}
      </div>

      <MovieList
        title={"Trending Movies"}
        url={"movies"}
        route={"movies"}
        movieList={trending}
        isShowBtn={true}
      ></MovieList>
      <MovieList
        title={"Top Rate"}
        url={"movies"}
        route={"movies"}
        movieList={trendingMovies}
        isShowBtn={true}
      ></MovieList>
      <MovieList
        title={"Trending TV Series"}
        url={"tv-series"}
        route={"movies"}
        movieList={trendingTV}
        isShowBtn={true}
      ></MovieList>
    </>
  );
}
