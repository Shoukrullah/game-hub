import { useQuery } from "@tanstack/react-query";
import APIClient, { FetchResponse } from "../services/api-client";

interface LinkVideo {
  480: string;
}

export interface VideoShape {
  id: number;
  name: string;
  preview: string;
  data: LinkVideo;
}

function useVideo(endPoint: number) {
  const apiClient = new APIClient<FetchResponse<VideoShape>>("/games");

  return useQuery({
    queryKey: ["video", endPoint],
    queryFn: () => apiClient.get(`${endPoint}/movies`),
    staleTime: 1000 * 60 * 24 * 7, // 1 week;
  });
}
export default useVideo;
