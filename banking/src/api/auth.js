import api from "./axios";

const TOKEN_KEY = "bankToken";

export function getToken() {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setToken(token) {
  try {
    localStorage.setItem(TOKEN_KEY, token);
  } catch {}
}

export function clearToken() {
  try {
    localStorage.removeItem(TOKEN_KEY);
  } catch {}
}

let interceptorsAttached = false;

export function attachInterceptors() {
  if (interceptorsAttached) return;
  interceptorsAttached = true;

  api.interceptors.request.use((config) => {
    const token = getToken();
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });
}

export async function login({ email, password }) {
  return api.post("/login", { email, password });
}

export async function register({ name, email, password }) {
  return api.post("/register", { name, email, password });
}

export async function logout() {
  return api.post("/logout");
}

export async function getUser() {
  return api.get("/user");
}

