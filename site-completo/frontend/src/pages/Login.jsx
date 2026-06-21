import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageShell from "../components/layout/PageShell";
import { authService } from "../services/authService";

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await authService.login(username, password);
      navigate("/admin");
    } catch (err) {
      setError("Credenciais inválidas");
    } finally {
      setLoading(false);
    }
  }

  return (
    <PageShell>
      <div className="site-container py-20">
        <div className="mx-auto max-w-md">
          <h1 className="heading text-4xl sm:text-5xl mb-8">Login Admin</h1>

          {error && (
            <p className="mb-6 text-sm font-semibold text-red-700">{error}</p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-ink/60 mb-1">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full border border-ink/30 bg-transparent px-3 py-2 text-sm focus:border-ink focus:outline-none"
                placeholder="admin"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-ink/60 mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full border border-ink/30 bg-transparent px-3 py-2 text-sm focus:border-ink focus:outline-none"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full font-display text-sm font-bold uppercase tracking-widest underline underline-offset-4 hover:opacity-60 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Entrando..." : "Entrar"}
            </button>
          </form>

          <p className="mt-6 text-xs text-ink/50">
            Credenciais padrão: admin / admin123
          </p>
        </div>
      </div>
    </PageShell>
  );
}
