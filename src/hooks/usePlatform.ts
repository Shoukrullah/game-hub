import { useQuery } from "@tanstack/react-query";
import APIClient from "../services/api-client";
import staticPlatforms from "../services/staticPlatforms";

export interface PlatForms {
  id?: number 
  name: string;
  slug: string
}
function usePlatform() {
  const ApiClient = new APIClient<PlatForms>("/platforms/lists/parents");

  return useQuery({
    queryKey: ["platforms"],
    queryFn: ApiClient.getAll,
    staleTime: 1000 * 60 * 24, //1 day
    initialData: {count: staticPlatforms.length, next: null,pervious: null,results: staticPlatforms}
  });
}
export default usePlatform;
