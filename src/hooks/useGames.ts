import { keepPreviousData, useInfiniteQuery, useQuery } from "@tanstack/react-query";
import APIClient from "../services/api-client";
import { PlatForms } from "./usePlatform";
import { GameQuery } from "../Store";

export interface PlatForm_Shape {
  platform: PlatForms;
}

export interface Game {
  id: number;
  name: string;
  rating: number;
  background_image: string;
  parent_platforms?: PlatForm_Shape[];
  metacritic: number;
  genres: PlatForms[];
  rating_top: number;
  slug: string;
}
function useGames(queryObject: GameQuery) {
  const ApiClient = new APIClient<Game>("/games");
  return useInfiniteQuery({
    queryKey: ["games", queryObject],
    queryFn: ({pageParam = 1 }) =>
      ApiClient.getAll({
        params: {
          genres: queryObject.genre?.id,
          parent_platforms: queryObject.platform?.id,
          search: queryObject?.search,
          ordering: queryObject?.sort?.slug,
          page: pageParam
        },
      }),
      initialPageParam:  1,
      getNextPageParam : (lastPage,allPages)=> {
        return lastPage.next ? allPages.length + 1 : undefined
      },
    staleTime: 1000 * 60 * 60 * 24, //1 day
  });
}
export default useGames;
// ApiClient.getAll.bind(ApiClient)
