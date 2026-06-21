import { useState } from "react";
import { contactService } from "../../services/contactService";

const initialState = { firstName: "", lastName: "", email: "", message: "" };

export default function ContactForm() {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [serverError, setServerError] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function validate() {
    const next = {};
    if (!values.firstName.trim()) next.firstName = "Required";
    if (!values.lastName.trim()) next.lastName = "Required";
    if (!values.email.trim()) next.email = "Required";
    else if (!/^\S+@\S+\.\S+$/.test(values.email)) next.email = "Enter a valid email";
    if (!values.message.trim()) next.message = "Required";
    return next;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus("sending");
    setServerError(null);
    try {
      await contactService.send(values);
      setStatus("sent");
      setValues(initialState);
    } catch (err) {
      setStatus("error");
      setServerError(err.message);
    }
  }

  const inputClasses =
    "w-full border-0 border-b border-ink/70 bg-transparent pb-2 text-base text-ink placeholder:text-ink/40 focus:border-ink focus:outline-none";
  const errorClasses = "mt-1 text-xs text-red-700";

  if (status === "sent") {
    return (
      <div className="max-w-xl py-6">
        <p className="font-display text-2xl font-extrabold uppercase">
          Message sent
        </p>
        <p className="mt-3 text-ink/80">
          Thank you — our team will follow up shortly.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="eyebrow-link mt-6 inline-block"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl space-y-8" noValidate>
      <fieldset>
        <legend className="font-display text-sm font-bold mb-3">Name</legend>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label htmlFor="firstName" className="text-sm text-ink/70">
              First Name <span className="text-ink/40">(required)</span>
            </label>
            <input
              id="firstName" name="firstName" type="text"
              value={values.firstName} onChange={handleChange}
              className={`${inputClasses} mt-2`}
              aria-invalid={Boolean(errors.firstName)}
            />
            {errors.firstName && <p className={errorClasses}>{errors.firstName}</p>}
          </div>
          <div>
            <label htmlFor="lastName" className="text-sm text-ink/70">
              Last Name <span className="text-ink/40">(required)</span>
            </label>
            <input
              id="lastName" name="lastName" type="text"
              value={values.lastName} onChange={handleChange}
              className={`${inputClasses} mt-2`}
              aria-invalid={Boolean(errors.lastName)}
            />
            {errors.lastName && <p className={errorClasses}>{errors.lastName}</p>}
          </div>
        </div>
      </fieldset>

      <div>
        <label htmlFor="email" className="text-sm text-ink/70">
          Email <span className="text-ink/40">(required)</span>
        </label>
        <input
          id="email" name="email" type="email"
          value={values.email} onChange={handleChange}
          className={`${inputClasses} mt-2`}
          aria-invalid={Boolean(errors.email)}
        />
        {errors.email && <p className={errorClasses}>{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="message" className="text-sm text-ink/70">
          Message <span className="text-ink/40">(required)</span>
        </label>
        <textarea
          id="message" name="message" rows={5}
          value={values.message} onChange={handleChange}
          className={`${inputClasses} mt-2 resize-none`}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message && <p className={errorClasses}>{errors.message}</p>}
      </div>

      {status === "error" && serverError && (
        <p className="text-sm text-red-700">Erro ao enviar: {serverError}</p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="font-display text-sm font-bold uppercase tracking-[0.15em] underline underline-offset-[6px] decoration-1 hover:opacity-60 transition-opacity disabled:opacity-40"
      >
        {status === "sending" ? "Sending…" : "Send"}
      </button>
    </form>
  );
}
