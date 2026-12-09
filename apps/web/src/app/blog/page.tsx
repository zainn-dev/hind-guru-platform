import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "../../components/PageHero";
import { listPublishedPosts } from "../../lib/server/data";
import { readingMinutes } from "../../lib/server/markdown";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Blog — NEET, JEE & Board Exam Guidance",
  description: "Study plans, exam tips and admission guidance for NEET, IIT-JEE and Class 8–12 students from The Hind Guru Academy, Okhla, New Delhi.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await listPublishedPosts();
  return (
    <>
      <PageHero
        crumb="Blog"
        eyebrow="Guidance from our teachers"
        title="Hind Guru Blog"
        description="Practical study plans, exam tips and admission advice for NEET, IIT-JEE and board students — and their parents."
      />
      <section className="section">
        <div className="container-page">
          {posts.length === 0 ? (
            <p className="text-slate-600">Articles are coming soon.</p>
          ) : (
            <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-[#2E9E44] hover:shadow-[0_8px_24px_rgba(1,32,43,0.08)]">
                    {p.cover ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.cover} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover" />
                    ) : (
                      <div className="flex aspect-[16/9] items-end bg-[#ECF8EE] p-5">
                        <span className="line-clamp-3 text-[20px] font-semibold leading-snug text-[#1E7330]">{p.title}</span>
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-5">
                      <div className="text-[12.5px] text-slate-500">
                        {new Date(p.publishedAt ?? p.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })} ·{" "}
                        {readingMinutes(p.body)} min read
                      </div>
                      <h2 className="mt-2 text-[18px] font-semibold leading-snug text-[#01202B] group-hover:text-[#1E7330]">{p.title}</h2>
                      <p className="mt-2 flex-1 text-[14px] leading-relaxed text-slate-600">{p.excerpt}</p>
                      <span className="mt-4 inline-flex items-center gap-1 text-[14px] font-medium text-[#1E7330]">
                        Read article <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
