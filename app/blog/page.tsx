import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Articles on distributed systems, backend engineering, Kafka, and AI-assisted development by Sunandan Gupta.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="container-page py-16">
      <h1 className="heading mb-10 text-3xl">Blog</h1>
      {posts.length === 0 ? (
        <p className="text-gray-500">No posts yet. Check back soon.</p>
      ) : (
        <div className="space-y-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="card block transition-colors hover:border-accent"
            >
              <p className="text-sm text-gray-500">{post.date}</p>
              <h2 className="mt-1 text-xl font-semibold text-white">
                {post.title}
              </h2>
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
      )}
    </div>
  );
}
