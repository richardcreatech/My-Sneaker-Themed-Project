export const API_BASE_URL = "https://sneaker-backend-rho.vercel.app";

export const apiFetch = (url, options = {}) =>
  fetch(url, {
    credentials: "include",
    ...options,
    headers: {
      ...(options.headers || {}),
    },
  });
