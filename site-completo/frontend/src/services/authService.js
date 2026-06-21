import { apiFetch, API_BASE } from "./api";

const TOKEN_KEY = "jwt_token";

export const authService = {
  async login(username, password) {
    const response = await apiFetch("/auth/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    });
    
    localStorage.setItem(TOKEN_KEY, response.token);
    
    return response;
  },

  logout() {
    localStorage.removeItem(TOKEN_KEY);
  },

  getToken() {
    return localStorage.getItem(TOKEN_KEY);
  },

  isAuthenticated() {
    return !!this.getToken();
  },

  getUsername() {
    const token = this.getToken();
    if (!token) return null;
    
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.sub;
    } catch {
      return null;
    }
  },
};
