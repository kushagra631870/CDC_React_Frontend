// src/component/Pages/students/api.js
const BASE = "http://127.0.0.1:8000/api";

export function getAccess() {
  return localStorage.getItem("accessToken");
}

export function getRefresh() {
  return localStorage.getItem("refreshToken");
}

export function logout() {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
  localStorage.removeItem("email");
}

/** Signup (optional) **/
export async function signup({ username, email, password }) {
  const res = await fetch(`${BASE}/signup/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password }),
  });
  return res.json();
}

/** Login -> returns { ok, access, refresh, raw } */
export async function login({ username, password }) {
  const res = await fetch(`${BASE}/token/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  let data = null;
  try {
    data = await res.json();
  } catch (e) {
    console.error("login() - failed to parse JSON", e);
  }

  if (!res.ok) {
    console.warn("login() - server returned error", res.status, data);
    return { ok: false, status: res.status, data };
  }

  if (data?.access) {
    localStorage.setItem("accessToken", data.access);
  }
  if (data?.refresh) {
    localStorage.setItem("refreshToken", data.refresh);
  }

  return { ok: true, access: data?.access, refresh: data?.refresh, raw: data };
}

/** Get user profile */
export async function me() {
  const token = getAccess();
  if (!token) return null;

  const res = await fetch(`${BASE}/me/`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) return null;
  return res.json();
}

/** Refresh token */
export async function refreshAccess() {
  const refresh = getRefresh();
  if (!refresh) return null;
  const res = await fetch(`${BASE}/token/refresh/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh }),
  });
  if (!res.ok) {
    logout();
    return null;
  }
  const data = await res.json();
  if (data.access) {
    localStorage.setItem("accessToken", data.access);
    return data.access;
  }
  return null;
}
