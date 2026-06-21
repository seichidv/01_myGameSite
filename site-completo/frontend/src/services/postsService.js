import { apiFetch } from "./api";

export const postsService = {
  getAll: () => apiFetch("/posts"),

  getBySlug: (slug) => apiFetch(`/posts/${slug}`),

  create: (data) =>
    apiFetch("/posts", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  update: (id, data) =>
    apiFetch(`/posts/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  remove: (id) =>
    apiFetch(`/posts/${id}`, {
      method: "DELETE",
    }),
};
