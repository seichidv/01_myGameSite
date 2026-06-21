import useInView from "../../hooks/useInView";

/**
 * Reveal
 * ------------------------------------------------------------------
 * Thin wrapper that attaches the `useInView` ref and toggles
 * `.is-visible` on `.reveal` once the element scrolls into the
 * viewport. Contains zero animation logic itself — the actual motion
 * (Flex style, Medium speed) is defined entirely in index.css.
 *
 *   <Reveal as="h1" className="heading text-6xl">Title</Reveal>
 *   <Reveal delay={2}>Staggered by 200ms (see reveal-delay-2 in CSS)</Reveal>
 */
export default function Reveal({
  children,
  as: Tag = "div",
  className = "",
  delay = 0,
}) {
  const [ref, inView] = useInView();
  const delayClass = delay ? `reveal-delay-${delay}` : "";

  return (
    <Tag
      ref={ref}
      className={`reveal ${delayClass} ${inView ? "is-visible" : ""} ${className}`.trim()}
    >
      {children}
    </Tag>
  );
}
