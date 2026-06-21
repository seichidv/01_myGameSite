import { Link } from "react-router-dom";
import ImagePlaceholder from "../common/ImagePlaceholder";

export default function BlogCard({ post }) {
  return (
    <Link to={`/blog/${post.slug}`} className="group block">
      <div className="aspect-[16/10] overflow-hidden">
        <ImagePlaceholder
          icon={post.icon}
          tone={post.tone}
          label={post.imageLabel}
          alt={post.title}
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="mt-5">
        <p className="text-xs uppercase tracking-[0.1em] text-ink/50">
          {post.date}
        </p>
        <h3 className="heading mt-2 text-2xl sm:text-3xl">{post.title}</h3>
        <p className="mt-3 max-w-md text-ink/80">{post.excerpt}</p>
        <span className="eyebrow-link mt-4 inline-block">Read More</span>
      </div>
    </Link>
  );
}
