import { useQuery } from "@tanstack/react-query";
import APIClient, { axiosInstance } from "../services/api-client";
import { Game } from "./useGames";
import { PlatForms } from "./usePlatform";

export interface GameInfo extends Game {
  description_raw: string;
  metacritic_platforms: string;
  released: string;
  publishers: PlatForms[]
}

function useGameInfo(slug: string) {
  const apiClient = new APIClient<GameInfo>("/games");
  return useQuery({
    queryKey: ["gameInfo", slug],
    queryFn: () => apiClient.get(slug),
    staleTime: 1000 * 60 * 24 * 7, //one week
    enabled: slug !== undefined,
  });
}
export default useGameInfo;
