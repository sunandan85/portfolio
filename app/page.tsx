import Link from "next/link";
import {
  achievements,
  allSkills,
  education,
  experience,
  profile,
  projects,
} from "@/lib/data";
import { getAllPosts } from "@/lib/posts";

export default function HomePage() {
  const posts = getAllPosts();

  return (
    <div className="container-page">
      {/* Hero */}
      <section className="py-20">
        <p className="mb-2 text-accent">Hi, my name is</p>
        <h1 className="text-4xl font-extrabold text-white sm:text-5xl">
          {profile.name}
        </h1>
        <h2 className="mt-2 text-2xl font-semibold text-gray-400 sm:text-3xl">
          {profile.title} @ {profile.company}
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">
          {profile.tagline}
        </p>
        <div className="mt-8 flex gap-4">
          <a
            href="/Sunandan_Resume_SDE.pdf"
            download
            className="rounded-lg bg-accent px-5 py-2.5 font-semibold text-surface transition-colors hover:bg-accent-dim"
          >
            Download Resume
          </a>
          <a
            href="#contact"
            className="rounded-lg border border-surface-border px-5 py-2.5 font-semibold text-white transition-colors hover:border-accent hover:text-accent"
          >
            Get in Touch
          </a>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="scroll-mt-20 py-10">
        <h2 className="heading mb-6">Skills</h2>
        <div className="flex flex-wrap gap-2">
          {allSkills.map((skill) => (
            <span key={skill} className="chip">
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="scroll-mt-20 py-10">
        <h2 className="heading mb-6">Experience</h2>
        <div className="space-y-8">
          {experience.map((job) => (
            <article key={`${job.company}-${job.role}`} className="card">
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                <h3 className="text-xl font-semibold text-white">
                  {job.role} · <span className="text-accent">{job.company}</span>
                </h3>
                <p className="text-sm text-gray-500">{job.period}</p>
              </div>
              <ul className="mt-4 space-y-3">
                {job.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3">
                    <span className="mt-1 text-accent">▹</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="scroll-mt-20 py-10">
        <h2 className="heading mb-6">Projects</h2>
        <div className="space-y-8">
          {projects.map((project) => (
            <article key={project.name} className="card">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-white">
                  {project.name}
                </h3>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-accent hover:underline"
                >
                  View on GitHub →
                </a>
              </div>
              <p className="mt-3">{project.description}</p>
              <ul className="mt-4 space-y-3">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3">
                    <span className="mt-1 text-accent">▹</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section id="achievements" className="scroll-mt-20 py-10">
        <h2 className="heading mb-6">Problem Solving</h2>
        <ul className="space-y-3">
          {achievements.map((achievement) => (
            <li key={achievement} className="flex items-start gap-3">
              <span className="mt-1 text-accent">▹</span>
              <span>{achievement}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Education */}
      <section id="education" className="scroll-mt-20 py-10">
        <h2 className="heading mb-6">Education</h2>
        <div className="space-y-4">
          {education.map((item) => (
            <article key={item.degree} className="card">
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                <h3 className="font-semibold text-white">{item.degree}</h3>
                <p className="text-sm text-gray-500">{item.period}</p>
              </div>
              <p className="mt-1 text-gray-400">{item.institution}</p>
              <p className="mt-1 text-sm text-gray-500">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Writing */}
      <section id="writing" className="scroll-mt-20 py-10">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="heading">Writing</h2>
          <Link href="/blog" className="text-sm text-accent hover:underline">
            All posts →
          </Link>
        </div>
        <div className="space-y-4">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="card block transition-colors hover:border-accent"
            >
              <p className="text-sm text-gray-500">{post.date}</p>
              <h3 className="mt-1 text-lg font-semibold text-white">
                {post.title}
              </h3>
              <p className="mt-2 text-gray-400">{post.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-20 py-10">
        <h2 className="heading mb-6">Contact</h2>
        <p className="max-w-xl text-lg leading-relaxed">
          I&apos;m open to interesting conversations — whether it&apos;s system
          design, distributed systems, AI-powered tooling, or a hard problem
          you think I&apos;d enjoy. Also happy to hear about new opportunities.
          The fastest way to reach me is email.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <a
            href={`mailto:${profile.email}`}
            className="card block hover:border-accent"
          >
            <p className="text-sm text-gray-500">Email</p>
            <p className="mt-1 break-all font-semibold text-white">
              {profile.email}
            </p>
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="card block hover:border-accent"
          >
            <p className="text-sm text-gray-500">LinkedIn</p>
            <p className="mt-1 font-semibold text-white">Sunandan Gupta</p>
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="card block hover:border-accent"
          >
            <p className="text-sm text-gray-500">GitHub</p>
            <p className="mt-1 font-semibold text-white">sunandan85</p>
          </a>
        </div>
      </section>
    </div>
  );
}
