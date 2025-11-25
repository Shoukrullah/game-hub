import { useQuery } from "@tanstack/react-query";
import APIClient from "../services/api-client";
import GenresStaticData from "../services/GenresStaticData";

export interface Genre_Shape {
  id: number;
  name: string;
  slug: string;
  games_count: number;
  image_background: string;
}



function useGenre() {
  const ApiClient = new APIClient<Genre_Shape>("/genres");
  return useQuery({
    queryKey: ["genres"],
    queryFn: ApiClient.getAll,
    staleTime: 1000 * 60 * 60 * 24, //1 day
    initialData: {
      count: GenresStaticData.length,
      results: GenresStaticData,
      next: null,
      pervious: null,
    },
  });
}
export default useGenre;
