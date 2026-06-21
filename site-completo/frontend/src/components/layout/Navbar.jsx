import { NavLink } from "react-router-dom";

const LINKS = [
  { to: "/blog", label: "Blog" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
  { to: "/admin", label: "Admin" },
];

export default function Navbar() {
  return (
    <header className="site-container relative z-30 flex items-center justify-between py-6">
      <NavLink
        to="/"
        className="font-display text-lg font-extrabold uppercase tracking-tight sm:text-xl"
      >
        Portfolio
      </NavLink>

      <nav className="flex items-center gap-6 sm:gap-9">
        {LINKS.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `font-display text-sm font-semibold sm:text-base ${
                isActive ? "underline underline-offset-[6px]" : "hover:opacity-60"
              } transition-opacity`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
