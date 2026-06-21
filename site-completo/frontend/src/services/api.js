export const API_BASE = "http://localhost:8080/api";

export async function apiFetch(path, options = {}) {
  const token = localStorage.getItem("jwt_token");
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };
  
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    headers,
    ...options,
  });

  if (!response.ok) {
    let errorMessage = `Erro ${response.status}`;
    try {
      const body = await response.json();
      errorMessage = body.message || errorMessage;
    } catch {
    }
    throw new Error(errorMessage);
  }

  if (response.status === 204) return null;

  return response.json();
}
