import Link from "next/link";
import { profile } from "@/lib/data";

const links = [
  { href: "/", label: "Home" },
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
  { href: "/blog", label: "Blog" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-surface-border bg-surface/80 backdrop-blur">
      <nav className="container-page flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="whitespace-nowrap text-lg font-bold text-white hover:text-accent"
        >
          <span className="hidden sm:inline">{profile.name}</span>
          <span className="sm:hidden">SG</span>
        </Link>
        <ul className="flex items-center gap-3 text-sm sm:gap-5">
          {links.map((link) => (
            <li key={link.href} className={link.href === "/" ? "hidden sm:block" : ""}>
              <Link
                href={link.href}
                className="whitespace-nowrap text-gray-400 transition-colors hover:text-accent"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
