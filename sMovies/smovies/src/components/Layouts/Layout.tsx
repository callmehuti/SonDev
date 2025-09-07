import React, { createContext, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
import Loading from "../Loading/Loading";

interface context {
  setLoading: React.Dispatch<React.SetStateAction<number>> | undefined;
}

export const loadingContext = createContext<context>({ setLoading: undefined});

export default function Layout() {
  const [loading, setLoading] = useState(0);
  return (
    <loadingContext.Provider value={{ setLoading}}>
      {loading > 0 ? <Loading /> : null}
      <Header />
      <Outlet />
      <Footer />
    </loadingContext.Provider>
  );
}
