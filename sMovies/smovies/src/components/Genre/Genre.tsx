import React from "react";
import styles2 from "../../pages/Genres/genres.module.scss";
import styles from "./genre.module.scss"
import { IGenres } from "../../interface/Movie";
import { Link } from "react-router-dom";

interface IProps {
  genres: IGenres[];
  type: string;
}

export default function Genre(props: IProps) {
  const { genres, type } = props;

  return (
    <div className={styles2.genres}>
      {genres.map((genre: IGenres, index: number) => {
        return (
          <Link
            to={`/${type}/genre/${genre.id}-${genre.name}`}
            className={styles.btn}
            key={index}
          >
            {genre.name}
          </Link>
        );
      })}
    </div>
  );
}
