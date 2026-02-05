import axios from "axios";

export const getMovies = async () => {
  const response = await axios.get("https://yts.mx/api/v2/list_movies.json");
  return response.data.data.movies;
};
