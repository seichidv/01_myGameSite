import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageShell from "../components/layout/PageShell";
import { postsService } from "../services/postsService";
import { contactService } from "../services/contactService";
import { authService } from "../services/authService";

const emptyForm = {
  slug: "", title: "", date: "", excerpt: "",
  paragraphs: [""], icon: "Lamp", tone: "sand", imageLabel: "",
};

export default function Admin() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [messages, setMessages] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [tab, setTab] = useState("posts"); 
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(true);

  function handleLogout() {
    authService.logout();
    navigate("/login");
  }

  useEffect(() => {
    loadAll();
  }, []);

  async function loadAll() {
    setLoading(true);
    try {
      const [postsData, messagesData] = await Promise.all([
        postsService.getAll(),
        contactService.getAll(),
      ]);
      setPosts(postsData);
      setMessages(messagesData);
    } catch (err) {
      setFeedback({ type: "error", text: err.message });
    } finally {
      setLoading(false);
    }
  }

  function handleField(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleParagraph(index, value) {
    const next = [...form.paragraphs];
    next[index] = value;
    setForm((prev) => ({ ...prev, paragraphs: next }));
  }

  function addParagraph() {
    setForm((prev) => ({ ...prev, paragraphs: [...prev.paragraphs, ""] }));
  }

  function removeParagraph(index) {
    setForm((prev) => ({
      ...prev,
      paragraphs: prev.paragraphs.filter((_, i) => i !== index),
    }));
  }

  function startEdit(post) {
    setEditingId(post.id);
    setForm({
      slug: post.slug,
      title: post.title,
      date: post.date,
      excerpt: post.excerpt || "",
      paragraphs: post.paragraphs.length > 0 ? post.paragraphs : [""],
      icon: post.icon || "Lamp",
      tone: post.tone || "sand",
      imageLabel: post.imageLabel || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFeedback(null);
    try {
      if (editingId) {
        await postsService.update(editingId, form);
        setFeedback({ type: "success", text: "Post atualizado com sucesso!" });
      } else {
        await postsService.create(form);
        setFeedback({ type: "success", text: "Post criado com sucesso!" });
      }
      setEditingId(null);
      setForm(emptyForm);
      await loadAll();
    } catch (err) {
      setFeedback({ type: "error", text: err.message });
    }
  }

  async function handleDelete(id, title) {
    if (!window.confirm(`Excluir "${title}"?`)) return;
    try {
      await postsService.remove(id);
      setFeedback({ type: "success", text: "Post excluído." });
      await loadAll();
    } catch (err) {
      setFeedback({ type: "error", text: err.message });
    }
  }

  const inputCls = "w-full border border-ink/30 bg-transparent px-3 py-2 text-sm focus:border-ink focus:outline-none";
  const labelCls = "block text-xs font-bold uppercase tracking-widest text-ink/60 mb-1";

  return (
    <PageShell>
      <div className="site-container py-10">
        <div className="flex items-center justify-between">
          <h1 className="heading text-4xl sm:text-5xl">Admin</h1>
          <button
            onClick={handleLogout}
            className="text-xs font-bold uppercase tracking-widest underline hover:opacity-60"
          >
            Sair
          </button>
        </div>

        {/* Tab switcher */}
        <div className="mt-6 flex gap-4 border-b border-ink/20 pb-0">
          {["posts", "messages"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`font-display text-sm font-bold uppercase tracking-widest pb-3 border-b-2 transition-colors ${
                tab === t ? "border-ink" : "border-transparent text-ink/40 hover:text-ink"
              }`}
            >
              {t === "posts" ? "Posts" : "Mensagens de Contato"}
            </button>
          ))}
        </div>

        {feedback && (
          <p className={`mt-4 text-sm font-semibold ${
            feedback.type === "success" ? "text-green-700" : "text-red-700"
          }`}>
            {feedback.text}
          </p>
        )}

        {tab === "posts" && (
          <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_2fr]">
            <div>
              <h2 className="heading text-2xl mb-6">
                {editingId ? "Editar post" : "Novo post"}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className={labelCls}>Slug *</label>
                  <input name="slug" value={form.slug} onChange={handleField}
                    required className={inputCls} placeholder="meu-post" />
                </div>
                <div>
                  <label className={labelCls}>Título *</label>
                  <input name="title" value={form.title} onChange={handleField}
                    required className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Data *</label>
                  <input name="date" type="date" value={form.date}
                    onChange={handleField} required className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Resumo</label>
                  <textarea name="excerpt" value={form.excerpt}
                    onChange={handleField} rows={2} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Parágrafos *</label>
                  <div className="space-y-2">
                    {form.paragraphs.map((p, i) => (
                      <div key={i} className="flex gap-2">
                        <textarea value={p} rows={3}
                          onChange={(e) => handleParagraph(i, e.target.value)}
                          className={`${inputCls} flex-1`} />
                        {form.paragraphs.length > 1 && (
                          <button type="button"
                            onClick={() => removeParagraph(i)}
                            className="text-xs text-red-600 hover:text-red-800 self-start pt-2">
                            ✕
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                  <button type="button" onClick={addParagraph}
                    className="mt-2 text-xs font-bold uppercase tracking-widest underline hover:opacity-60">
                    + parágrafo
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Ícone (lucide)</label>
                    <input name="icon" value={form.icon} onChange={handleField}
                      className={inputCls} placeholder="Lamp" />
                  </div>
                  <div>
                    <label className={labelCls}>Tom</label>
                    <select name="tone" value={form.tone} onChange={handleField}
                      className={inputCls}>
                      {["sand", "stone", "ink", "mist"].map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className={labelCls}>Label da imagem</label>
                  <input name="imageLabel" value={form.imageLabel}
                    onChange={handleField} className={inputCls}
                    placeholder="foto.jpg" />
                </div>
                <div className="flex gap-4 pt-2">
                  <button type="submit"
                    className="font-display text-sm font-bold uppercase tracking-widest underline underline-offset-4 hover:opacity-60">
                    {editingId ? "Salvar alterações" : "Criar post"}
                  </button>
                  {editingId && (
                    <button type="button" onClick={cancelEdit}
                      className="text-sm text-ink/50 hover:text-ink">
                      Cancelar
                    </button>
                  )}
                </div>
              </form>
            </div>

       
            <div>
              <h2 className="heading text-2xl mb-6">Posts no banco</h2>
              {loading && <p className="text-ink/60 text-sm">Carregando...</p>}
              <div className="space-y-4">
                {posts.map((post) => (
                  <div key={post.id}
                    className="flex items-start justify-between gap-4 border-b border-ink/10 pb-4">
                    <div>
                      <p className="font-display font-bold">{post.title}</p>
                      <p className="text-xs text-ink/50 mt-0.5">
                        /{post.slug} · {post.date}
                      </p>
                      <Link to={`/blog/${post.slug}`}
                        className="text-xs underline hover:opacity-60 mt-1 inline-block">
                        Ver post →
                      </Link>
                    </div>
                    <div className="flex gap-3 shrink-0">
                      <button onClick={() => startEdit(post)}
                        className="text-xs font-bold uppercase tracking-widest underline hover:opacity-60">
                        Editar
                      </button>
                      <button onClick={() => handleDelete(post.id, post.title)}
                        className="text-xs font-bold uppercase tracking-widest text-red-600 underline hover:opacity-60">
                        Excluir
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "messages" && (
          <div className="mt-8">
            <h2 className="heading text-2xl mb-6">
              Mensagens recebidas ({messages.length})
            </h2>
            {loading && <p className="text-ink/60 text-sm">Carregando...</p>}
            <div className="space-y-6">
              {messages.map((msg) => (
                <div key={msg.id}
                  className="border border-ink/15 p-5">
                  <div className="flex justify-between text-xs text-ink/50 mb-2">
                    <span className="font-bold">
                      {msg.firstName} {msg.lastName} — {msg.email}
                    </span>
                    <span>{new Date(msg.createdAt).toLocaleString("pt-BR")}</span>
                  </div>
                  <p className="text-sm leading-relaxed">{msg.message}</p>
                </div>
              ))}
              {!loading && messages.length === 0 && (
                <p className="text-ink/60 text-sm">Nenhuma mensagem ainda.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </PageShell>
  );
}
