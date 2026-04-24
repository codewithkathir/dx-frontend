import axios, { AxiosError } from "axios";
import { store } from "@src/store/index";

const api = axios.create({
  baseURL: "http://localhost:5002/web/",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

/* ============================
   REQUEST INTERCEPTOR
============================ */
api.interceptors.request.use(
  (config) => {
    const state = store.getState();
    const token = state?.auth?.user?.token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

/* ============================
   RESPONSE INTERCEPTOR
============================ */
api.interceptors.response.use(
  (response) => {
    // ✅ ONLY return backend `data`
    console.log(response.data?.data)
    return response.data?.data;
  },
  (error: AxiosError<any>) => {
    const status = error.response?.status;

    // if (status === 401) {
    //   window.location.href = "/login";
    // }

    // ✅ ONLY return backend error data
    return Promise.reject(
      error.response?.data?.data ?? {
        message: "Something went wrong",
      }
    );
  }
);

export default api;
