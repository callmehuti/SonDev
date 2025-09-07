import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import styles from "./movielist.module.scss";
import MovieItem from "../MovieItem/MovieItem";
import { IMovie } from "../../interface/Movie";

interface IProps {
  title: string;
  url: string;
  route: string;
  movieList: IMovie[];
  isShowBtn: boolean;
}

export default function MovieList(props: IProps) {
  const { title, url, route, movieList, isShowBtn } = props; // destructuring
  return (
    <div className={styles.movieListContainer}>
      <div className="MovieListWrapper">
        {/* Top */}
        <div className={styles.movieListHeader}>
          <h3 className={styles.movieListName}>{title}</h3>
          {isShowBtn ? (
            <Link to={url} className={styles.movieListButton}>
              See more
            </Link>
          ) : null}
        </div>
        {/* Bottom */}
        <div className="swiperContainer">
          <Swiper
            slidesPerView={5}
            loop={false}
            spaceBetween={30}
            pagination={{ clickable: true }}
          >
            <div className="MovieList">
              {movieList.map((movie: IMovie, index: number) => {
                return (
                  <SwiperSlide key={index}>
                    <MovieItem movieProp={movie} route={route}/>
                  </SwiperSlide>
                );
              })}
            </div>
          </Swiper>
        </div>
      </div>
    </div>
  );
}

