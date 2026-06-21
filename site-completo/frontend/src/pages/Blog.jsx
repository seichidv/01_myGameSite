import { useEffect, useState } from "react";
import PageShell from "../components/layout/PageShell";
import BlogCard from "../components/blog/BlogCard";
import Reveal from "../components/common/Reveal";
import { postsService } from "../services/postsService";

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    postsService.getAll()
      .then(setPosts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <PageShell>
      <section className="site-container py-16 lg:py-20">
        <Reveal as="h1" className="heading text-5xl sm:text-6xl lg:text-7xl">
          Journal
        </Reveal>
        <Reveal as="p" delay={2} className="mt-4 max-w-xl text-lg text-ink/80">
          Notes from the design table — process, craft, and the small
          decisions behind every release.
        </Reveal>

        {loading && (
          <p className="mt-14 text-ink/60">Carregando posts...</p>
        )}
        {error && (
          <p className="mt-14 text-red-600">Erro ao carregar posts: {error}</p>
        )}
        {!loading && !error && (
          <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
            {posts.map((post, index) => (
              <Reveal key={post.slug} delay={Math.min((index % 3) + 1, 4)}>
                <BlogCard post={post} />
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </PageShell>
  );
}
