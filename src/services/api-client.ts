import axios, { AxiosRequestConfig } from "axios";
export interface FetchResponse<T> {
  count: number;
  next: string | null;
  pervious: string | null;
  results: T[];
}
export const axiosInstance = axios.create({
  baseURL: "https://api.rawg.io/api",
  params: {
    key: "c71ae0e95327414997409b4d5d102df0",
  },
});

class APIClient<T> {
  endPoint: string;
  constructor(endpoint: string) {
    this.endPoint = endpoint;
  }
  //instead of async getAll() because we don't want to add a bind getall = async()=> {}
  getAll = async (config: AxiosRequestConfig) => {
    return (
      await axiosInstance.get<FetchResponse<T>>(`${this.endPoint}`, config)
    ).data;
  };
  get = async (id: string | number) => {
    return (await axiosInstance.get<T>(`${this.endPoint + "/" + id}`)).data;
  };
}

export default APIClient;
