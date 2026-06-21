import {
  Image,
  Dice5,
  Boxes,
  Swords,
  Headphones,
  Glasses,
  UsersRound,
  Lamp,
  NotebookPen,
  Flower2,
} from "lucide-react";

const ICONS = {
  Image,
  Dice5,
  Boxes,
  Swords,
  Headphones,
  Glasses,
  UsersRound,
  Lamp,
  NotebookPen,
  Flower2,
};

const TONE_STYLES = {
  sand: "from-[#cdb9a3] via-[#bfae9a] to-[#a89481]",
  stone: "from-[#d8d4cc] via-[#c7c3bc] to-[#b3aea4]",
  ink: "from-[#3a3a3a] via-[#262626] to-[#141414]",
  mist: "from-[#ece9e4] via-[#ddd9d2] to-[#c7c3bc]",
};

export default function ImagePlaceholder({
  src,
  alt = "",
  icon = "Image",
  label,
  tone = "sand",
  className = "",
}) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className={`h-full w-full object-cover ${className}`}
        loading="lazy"
      />
    );
  }

  const Icon = ICONS[icon] ?? ICONS.Image;
  const gradient = TONE_STYLES[tone] ?? TONE_STYLES.sand;
  const isDark = tone === "ink";

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br ${gradient} ${className}`}
      role="img"
      aria-label={alt || label || "Placeholder image"}
    >
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #000 1px, transparent 0)",
          backgroundSize: "22px 22px",
        }}
      />
      <Icon
        strokeWidth={1.25}
        className={`relative h-16 w-16 ${isDark ? "text-white/70" : "text-ink/40"}`}
      />
      {label && (
        <span
          className={`absolute bottom-4 left-4 font-display text-[10px] font-bold uppercase tracking-[0.15em] ${
            isDark ? "text-white/60" : "text-ink/45"
          }`}
        >
          {label}
        </span>
      )}
    </div>
  );
}
