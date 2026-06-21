import { apiFetch } from "./api";

export const contactService = {
  /** POST /api/contact-messages → envia o formulario de contato */
  send: (data) =>
    apiFetch("/contact-messages", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  /** GET /api/contact-messages → lista mensagens (pagina admin) */
  getAll: () => apiFetch("/contact-messages"),
};
