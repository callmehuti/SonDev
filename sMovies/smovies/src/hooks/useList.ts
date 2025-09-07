import { useEffect } from "react";
import { IMovie } from "../interface/Movie";
import { IParams, get } from "../services";
import { api } from "../constants/APIs";

export default function useList(

  listType: string,
  page: number,
  type: string,
  quantity: number = 0,
  data: IMovie[],
  setData: React.Dispatch<React.SetStateAction<IMovie[]>>,
  param: string | undefined,
  setLoading: React.Dispatch<React.SetStateAction<number>> | undefined
) {
  useEffect(() => {
    const fetch = async () => {
      const finalApi = param
        ? api.getDiscover(listType)
        : api.getList(listType);
      const params: IParams = { page };
      if (param) {
        params.genresID = param.split("-")[0];
      } else {
        params.type = type;
      }
      if (!setLoading) return;
      setLoading((prev) => prev + 1);
      const res = await get(finalApi, params);
      setLoading((prev) => prev -1);

      if (quantity === 0) {
        setData([...data, ...res.results]);
      } else {
        const filterData = res.results.filter(
          (item: IMovie, index: number) => index < quantity
        );
        setData(filterData);
      }
    };
    fetch();
  }, [listType, page, type]);
}
