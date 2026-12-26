import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const VITE_API_URL = "https://api.example.com";

export const API = createApi({
  reducerPath: "api",

  baseQuery: fetchBaseQuery({
    baseUrl: VITE_API_URL,
  }),

  endpoints: () => ({}),
});
