import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getBlogBySlug, getBlogPosts } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);
  return { title: post?.title ?? "Insight" };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);
  if (!post) notFound();
  const others = (await getBlogPosts()).filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 lg:px-6">
      <p className="text-xs uppercase tracking-[0.18em] text-gold-deep">{post.category}</p>
      <h1 className="mt-3 font-display text-4xl text-navy sm:text-5xl">{post.title}</h1>
      <p className="mt-4 text-lg text-ink/65">{post.excerpt}</p>
      <div className="relative mt-8 h-72 overflow-hidden rounded-[2rem] sm:h-96">
        <Image src={post.imageUrl} alt={post.title} fill className="object-cover" sizes="800px" />
      </div>
      {post.content.split("\n\n").map((para) => (
        <p key={para.slice(0, 30)} className="mt-6 leading-relaxed text-ink/80">
          {para}
        </p>
      ))}
      {others.length ? (
        <section className="mt-16 border-t border-navy/10 pt-10">
          <h2 className="font-display text-2xl text-navy">More from the desk</h2>
          <ul className="mt-4 grid gap-3">
            {others.map((item) => (
              <li key={item.id}>
                <a href={`/blog/${item.slug}`} className="text-gold-deep hover:underline">
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </main>
  );
}
