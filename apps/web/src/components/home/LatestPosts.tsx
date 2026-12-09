import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Post } from "../../lib/schemas";

/** Three newest blog articles for the home page. */
export function LatestPosts({ posts }: { posts: Post[] }) {
  if (posts.length === 0) return null;
  return (
    <section aria-labelledby="blog-h" className="section bg-[#F8F8F8]">
      <div className="container-page">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="blog-h" className="text-[26px] font-semibold leading-[1.3] text-[#01202B] sm:text-[30px] lg:text-[36px]">
              Guidance for parents &amp; students
            </h2>
            <p className="mt-3 text-[15px] text-slate-700">Study plans and exam advice from our teachers.</p>
          </div>
          <Link href="/blog" className="btn-secondary self-start md:self-auto">
            All articles
          </Link>
        </div>
        <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 transition hover:border-[#2E9E44]">
                <span className="text-[12.5px] text-slate-500">
                  {new Date(p.publishedAt ?? p.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                </span>
                <h3 className="mt-2 text-[17px] font-semibold leading-snug text-[#01202B] group-hover:text-[#1E7330]">{p.title}</h3>
                <p className="mt-2 line-clamp-3 flex-1 text-[14px] leading-relaxed text-slate-600">{p.excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-[14px] font-medium text-[#1E7330]">
                  Read <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
