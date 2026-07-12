import { authClient } from "./auth-client.js";

const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function request(path: string, options: RequestInit = {}) {
  const url = `${BACKEND_URL}${path}`;

  // Get session details from Better Auth client
  const session = await authClient.getSession();
  const token = session?.data?.session?.token;

  const headers = new Headers(options.headers);
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }
  if (!(options.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const res = await fetch(url, {
    ...options,
    headers,
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Request failed with status ${res.status}`);
  }

  return res.json();
}

export const http = {
  get: (path: string, options?: RequestInit) => request(path, { ...options, method: "GET" }),
  post: (path: string, body: any, options?: RequestInit) =>
    request(path, {
      ...options,
      method: "POST",
      body: body instanceof FormData ? body : JSON.stringify(body),
    }),
  patch: (path: string, body: any, options?: RequestInit) =>
    request(path, {
      ...options,
      method: "PATCH",
      body: body instanceof FormData ? body : JSON.stringify(body),
    }),
  delete: (path: string, options?: RequestInit) => request(path, { ...options, method: "DELETE" }),
};
