import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { CounsellingForm } from "../../../components/CounsellingForm";
import { getPublishedPost, listPublishedPosts } from "../../../lib/server/data";
import { readingMinutes, renderMarkdown } from "../../../lib/server/markdown";

export const revalidate = 300;

export async function generateStaticParams() {
  return (await listPublishedPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = await getPublishedPost((await params).slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.excerpt, images: post.cover ? [post.cover] : undefined, publishedTime: post.publishedAt },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPublishedPost((await params).slug);
  if (!post) notFound();
  const others = (await listPublishedPosts()).filter((p) => p.slug !== post.slug).slice(0, 3);
  const date = post.publishedAt ?? post.createdAt;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: date,
    dateModified: post.updatedAt,
    image: post.cover ? [post.cover] : undefined,
    mainEntityOfPage: `https://thehindguru.com/blog/${post.slug}`,
    author: { "@type": "Organization", name: "The Hind Guru Academy" },
    publisher: { "@type": "Organization", name: "The Hind Guru Academy", logo: { "@type": "ImageObject", url: "https://thehindguru.com/images/logo.png" } },
  };

  return (
    <article className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="container-page max-w-3xl pb-6 pt-8 sm:pt-12">
        <Link href="/blog" className="inline-flex items-center gap-1 text-[14px] font-medium text-[#1E7330] hover:underline">
          <ArrowLeft className="h-4 w-4" /> All articles
        </Link>
        <h1 className="mt-4 text-[28px] font-semibold leading-tight text-[#01202B] sm:text-[38px]">{post.title}</h1>
        <p className="mt-3 text-[14px] text-slate-500">
          The Hind Guru Academy · {new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })} · {readingMinutes(post.body)} min read
        </p>
        {post.cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.cover} alt="" className="mt-6 aspect-[16/9] w-full rounded-2xl object-cover" />
        )}
        <div className="hg-prose mt-8" dangerouslySetInnerHTML={{ __html: renderMarkdown(post.body) }} />
      </div>

      <section className="section bg-[#F8F8F8]">
        <div className="container-page grid max-w-5xl grid-cols-1 gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-[24px] font-semibold text-[#01202B]">Talk to a counsellor</h2>
            <p className="mt-2 text-[15px] text-slate-600">Free advice on the right course, batch and scholarship for your child.</p>
            {others.length > 0 && (
              <div className="mt-8">
                <h3 className="text-[15px] font-semibold text-[#01202B]">More articles</h3>
                <ul className="mt-3 space-y-2">
                  {others.map((o) => (
                    <li key={o.slug}>
                      <Link href={`/blog/${o.slug}`} className="text-[15px] text-[#1E7330] hover:underline">
                        {o.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <CounsellingForm />
          </div>
        </div>
      </section>
    </article>
  );
}
