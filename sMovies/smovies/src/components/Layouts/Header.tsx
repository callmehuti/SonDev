import { Link } from "react-router-dom";
import styles from "./header.module.scss";

interface IMenu {
  url: string;
  name: string;
}

export default function Header() {
  const menus: IMenu[] = [
    {
      url: "/",
      name: "Home",
    },
    {
      url: "/movies",
      name: "Movies",
    },
    {
      url: "/tv-series",
      name: "TV Series",
    },
    {
      url: "/genres",
      name: "Genres",
    },
  ];
  return (
    <div className={styles.headerContainer}>
      <div className={styles.headerWrapper}>
        <h1 className={styles.logo}>sMovies</h1>
        <nav>
          <ul className={styles.menuBar}>
            {menus.map((menu: IMenu, index: number) => {
              return (
                <li key={index}>
                  <Link to={menu.url} className={styles.customLink}>
                    {menu.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
