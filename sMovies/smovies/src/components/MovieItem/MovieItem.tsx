import React from "react";
import { Link } from "react-router-dom";
import { IoPlay } from "react-icons/io5";
import styles from "./movieitem.module.scss";
import { IMovie } from "../../interface/Movie";
import { getOriginImage } from "../../utils";

interface IProps {
  movieProp: IMovie;
  route: string;
}

export default function MovieItem(props: IProps) {
  const { route, movieProp } = props;
  return (
    // <Link to={`detail/${movieProp.id}`}>
    <Link to={route ? `${route}/detail/${movieProp.id}` : `detail/${movieProp.id}`}>
      <div className={styles.movieItem}>
        <div className={styles.imageContainer}>
          <div className={styles.overlay}>
            <div className={styles.button}>
              <IoPlay />
            </div>
          </div>
          <img src={getOriginImage(movieProp.poster_path)} alt="Movie Item" />
          {/* <img src={`https://image.tmdb.org/t/p/w500` + movieProp.poster_path} alt="Movie Item" /> */}
        </div>
        <p className={styles.movieName}>{movieProp.title || movieProp.name}</p>
      </div>
    </Link>
  );
}

