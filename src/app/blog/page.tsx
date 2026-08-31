import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { pexels } from "@/lib/constants";
import { getBlogPosts } from "@/lib/queries";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Faisalabad property insights" };

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <main>
      <PageHero
        image={pexels(31552071)}
        kicker="Insights"
        title="How Faisalabad is buying"
        subtitle="Guides on documents, societies, agricultural land and premium corridors."
      />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 md:grid-cols-2 lg:px-6">
        {posts.map((post) => (
          <Link key={post.id} href={`/blog/${post.slug}`} className="card-lift overflow-hidden rounded-3xl bg-white">
            <div className="relative h-56">
              <Image src={post.imageUrl} alt={post.title} fill className="object-cover" sizes="50vw" />
            </div>
            <div className="p-6">
              <p className="text-xs uppercase tracking-[0.16em] text-gold-deep">{post.category}</p>
              <h2 className="mt-2 font-display text-2xl text-navy">{post.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">{post.excerpt}</p>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
