import { useQuery } from "@tanstack/react-query";
import APIClient, { FetchResponse } from "../services/api-client";

interface ScreenShots {
  id: number;
  image: string;
  hidden: boolean;
  width: number;
  height: number;
}

function useScreenShots(id: number) {
  const apiClient = new APIClient<FetchResponse<ScreenShots>>(`/games`);

  return useQuery({
    queryKey: ["screenShot", id],
    queryFn: () => apiClient.get(`${id}/screenshots`),
    staleTime: 1000 * 60 * 24 * 7,//one week
  });
}
export default useScreenShots