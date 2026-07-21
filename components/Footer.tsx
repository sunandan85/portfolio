import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-surface-border py-8">
      <div className="container-page flex flex-col items-center gap-2 text-sm text-gray-500 sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <div className="flex gap-4">
          <a href={`mailto:${profile.email}`} className="hover:text-accent">
            Email
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent"
          >
            LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
