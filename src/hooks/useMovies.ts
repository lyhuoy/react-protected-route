import { useQuery } from "@tanstack/react-query";
import { getMovies } from "../libs/api/yts";

export const useMovies = () => {
  return useQuery({
    queryKey: ["movies"],
    queryFn: getMovies,
  });
};
