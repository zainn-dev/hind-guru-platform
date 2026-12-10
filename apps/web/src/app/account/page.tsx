import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, BookOpen, Info, Trophy } from "lucide-react";
import { currentMember, currentStudentId } from "../../lib/server/auth";
import { getSiteInfo } from "../../lib/server/siteContent";
import { telHref, fmtPhone } from "../../lib/siteContent";
import { LogoutButton } from "../../components/portal/LogoutButton";

export const dynamic = "force-dynamic";

/** Landing page for a Google sign-in whose Gmail is not linked to a student roll number yet. */
export default async function AccountPage() {
  if (await currentStudentId()) redirect("/dashboard");
  const member = await currentMember();
  if (!member) redirect("/login");
  const phone = (await getSiteInfo()).phones[0] ?? "";
  const first = member.name.split(" ")[0];

  return (
    <div className="bg-[#F8F8F8]">
      <div className="container-page !max-w-3xl space-y-5 py-8 sm:py-12">
        <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div className="flex items-center gap-4">
            {member.picture ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={member.picture} alt="" referrerPolicy="no-referrer" className="h-14 w-14 rounded-full border border-slate-200" />
            ) : (
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2E9E44] text-xl font-semibold text-white">
                {first.charAt(0).toUpperCase()}
              </span>
            )}
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#1E7330]">Welcome to Hind Guru</p>
              <h1 className="truncate text-2xl font-semibold text-[#01202B]">Hi, {first}!</h1>
              <p className="truncate text-sm text-slate-600">{member.email}</p>
            </div>
          </div>
          <LogoutButton />
        </div>

        <div className="flex gap-3 rounded-2xl border border-[#2E9E44]/25 bg-[#2E9E44]/[0.06] p-5 text-sm leading-relaxed text-[#01202B]">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1E7330]" aria-hidden="true" />
          <p>
            Already a Hind Guru student? Ask the academy to link <strong>{member.email}</strong> to your roll number. After
            that, this Google account opens your attendance, test marks and rank directly.
            {phone && (
              <>
                {" "}Call{" "}
                <a href={telHref(phone)} className="font-semibold text-[#1E7330] underline">
                  {fmtPhone(phone)}
                </a>
                .
              </>
            )}
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <Link href="/scholarship#register" className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-[#2E9E44]/50 hover:shadow-sm">
            <Trophy className="h-6 w-6 text-[#E8A600]" aria-hidden="true" />
            <h2 className="mt-3 font-semibold text-[#01202B]">Register for HGST</h2>
            <p className="mt-1 text-sm text-slate-600">Up to 100% tuition scholarship for NEET &amp; IIT-JEE.</p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#1E7330]">
              Apply now <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </span>
          </Link>
          <Link href="/courses" className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-[#2E9E44]/50 hover:shadow-sm">
            <BookOpen className="h-6 w-6 text-[#1E7330]" aria-hidden="true" />
            <h2 className="mt-3 font-semibold text-[#01202B]">Explore courses</h2>
            <p className="mt-1 text-sm text-slate-600">NEET, IIT-JEE, Foundation, CUET &amp; more.</p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#1E7330]">
              See courses <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
