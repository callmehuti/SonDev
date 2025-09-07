import React, { useContext, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { RoutesVariable } from "../../constants/Routes";
import { IoIosCloseCircle } from "react-icons/io";
// export default
import styles from "./movies.module.scss";
import useList from "../../hooks/useList";
import { MovieType, api, type } from "../../constants/APIs";
import MovieItem from "../../components/MovieItem/MovieItem";
import { IMovie } from "../../interface/Movie";
import { get } from "../../services";
import { loadingContext } from "../../components/Layouts/Layout";

export default function Movies() {
  const { setLoading } = useContext(loadingContext);
  // const navigate = useNavigate(); // Dieu huong
  const { pathname } = useLocation();
  const { param } = useParams();

  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState<IMovie[]>([]);
  // console.log("----", pathname);
  // Component re-render when state, props and parent is re=

  const paths = pathname.split("/");
  const firstPath = "/" + paths[1];
  const listType = firstPath === RoutesVariable.MOVIES ? type.movie : type.tv;

  let header = firstPath === RoutesVariable.MOVIES ? "Movies" : "TV-Series";
  console.log(header);

  if (param) {
    header = param.split("-")[1];
  }

  const movieType =
    firstPath === RoutesVariable.MOVIES
      ? MovieType.UP_COMMING
      : MovieType.POPULAR;

  useList(listType, page, movieType, 10, data, setData, param, setLoading);

  const handleSearch = async (e: React.KeyboardEvent) => {
    if (e.key !== "Enter" || !keyword) return;
    // page=page&query=hit
    const params = {
      // `page=${page}&query=${keyword}`
      page: page,
      query: keyword,
    };

    if (!setLoading) return;
    setLoading((prev) => prev + 1);
    // setLoading(loading + 1)
    const response = await get(
      api.getSearch(pathname === RoutesVariable.MOVIES ? type.movie : type.tv),
      params
    );
    setLoading((prev) => prev - 1);

    // console.log(response);
    setData(response.results);
  };

  const handleLoadMore = () => {
    setPage(page + 1);
    //call api
  };

  // console.log(list);

  return (
    <>
      <div className={styles.banner}>
        <h2 className={styles.bannerHeading}>{header}</h2>
      </div>

      <div className={styles.pageContent}>
        {!param ? (
          <div className={styles.searchHolder}>
            <input
              type="text"
              placeholder="Enter keyword"
              className={styles.searchInput}
              onChange={(e) => setKeyword(e.target.value)}
              value={keyword}
              onKeyDown={handleSearch}
            />
            {keyword !== "" ? (
              <span
                className={styles.closeButton}
                onClick={() => setKeyword("")}
              >
                <IoIosCloseCircle />
              </span>
            ) : null}
          </div>
        ) : null}
        <div className={styles.movieList}>
          {data.map((movie: IMovie, index: number) => {
            return <MovieItem movieProp={movie} key={index} route={""} />;
          })}
        </div>

        <div className={styles.buttonHolder}>
          <button className={styles.btn} onClick={handleLoadMore}>
            Load More
          </button>
        </div>
      </div>
    </>
  );
}
