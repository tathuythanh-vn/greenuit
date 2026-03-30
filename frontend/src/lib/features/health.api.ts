import { baseApi } from "../api";

interface HealthResponse {
  status: string;
  uptime: number;
}

export const healthApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getHealth: builder.query<HealthResponse, void>({
      query: () => "/api/health",
    }),
  }),
});

export const { useGetHealthQuery } = healthApi;
