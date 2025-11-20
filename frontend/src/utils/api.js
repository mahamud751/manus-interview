import { store } from "../store";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/api/v1";

export const authenticatedFetch = async (url, options = {}) => {
  const state = store.getState();
  const token = state.auth.accessToken;

  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const finalOptions = {
    ...options,
    headers,
  };

  return fetch(`${API_BASE_URL}${url}`, finalOptions);
};

export const apiGet = (url) => authenticatedFetch(url, { method: "GET" });

export const apiPost = (url, data) =>
  authenticatedFetch(url, {
    method: "POST",
    body: JSON.stringify(data),
  });

export const apiPut = (url, data) =>
  authenticatedFetch(url, {
    method: "PUT",
    body: JSON.stringify(data),
  });

export const apiDelete = (url) => authenticatedFetch(url, { method: "DELETE" });

export const apiLogout = () =>
  authenticatedFetch("/auth/logout", {
    method: "POST",
  });
