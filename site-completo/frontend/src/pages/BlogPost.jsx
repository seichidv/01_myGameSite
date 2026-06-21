import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import PageShell from "../components/layout/PageShell";
import ImagePlaceholder from "../components/common/ImagePlaceholder";
import Reveal from "../components/common/Reveal";
import { postsService } from "../services/postsService";

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    postsService.getBySlug(slug)
      .then(setPost)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <PageShell>
        <p className="site-container py-24 text-ink/60">Loading...</p>
      </PageShell>
    );
  }

  if (error || !post) {
    return (
      <PageShell>
        <section className="site-container py-24 text-center">
          <h1 className="heading text-4xl">Post not found</h1>
          <Link to="/blog" className="eyebrow-link mt-6 inline-block">
            Back to journal
          </Link>
        </section>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <Reveal className="h-[40vh] min-h-[260px] sm:h-[48vh] lg:h-[56vh]">
        <ImagePlaceholder
          icon={post.icon}
          tone={post.tone}
          label={post.imageLabel}
          alt={post.title}
        />
      </Reveal>

      <article className="site-container py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal>
              <p className="text-xs uppercase tracking-[0.1em] text-ink/50">
                {post.date}
              </p>
              <h1 className="heading mt-3 text-4xl sm:text-5xl lg:text-6xl">
                {post.title}
              </h1>
            </Reveal>

            <Reveal
              delay={2}
              className="mt-8 max-w-prose space-y-5 text-base leading-relaxed text-ink/90 sm:text-lg"
            >
              {post.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </Reveal>

            <Reveal delay={3}>
              <Link to="/blog" className="eyebrow-link mt-8 inline-block">
                ← Voltar ao journal
              </Link>
            </Reveal>
          </div>
        </div>
      </article>
    </PageShell>
  );
}
