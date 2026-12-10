import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, ChevronRight, Clock, GraduationCap, MessageSquare } from "lucide-react";
import { notFound } from "next/navigation";
import { getFaculty } from "../../../lib/server/siteContent";

export const revalidate = 300;

async function findFaculty(id: string) {
  return (await getFaculty()).find((f) => f.id === id) ?? null;
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const f = await findFaculty((await params).id);
  if (!f) return { title: "Faculty" };
  return {
    title: `${f.name} — ${f.subject} Faculty`,
    description: f.bio,
  };
}

export default async function FacultyProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const faculty = await findFaculty((await params).id);
  if (!faculty) notFound();

  return (
    <div className="container-page py-8 sm:py-10">
      <div className="mx-auto max-w-4xl space-y-5">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
          <Link href="/" className="hover:text-[#1E7330]">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/faculty" className="hover:text-[#1E7330]">Faculty</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-[#1E7330] truncate">{faculty.name}</span>
        </nav>

        <div className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-[0_8px_30px_-12px_rgba(15,23,42,0.12)]">
          <div className="h-24 sm:h-28 bg-gradient-to-br from-[#1E7330] to-[#2E9E44]" />
          <div className="px-6 sm:px-8 pb-8 -mt-14 space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5">
              <img
                src={faculty.imageUrl}
                alt={faculty.name}
                className="h-28 w-28 rounded-full object-cover object-top border-4 border-white shadow-lg bg-[#F8FAF8]"
              />
              <div className="space-y-2 sm:pb-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#ECF8EE] border border-[#BBF7D0] px-3 py-1 text-xs font-extrabold text-[#1E7330]">
                    {faculty.subject} • {faculty.experienceYears}+ Years Experience
                  </span>
                  {faculty.employeeCode && (
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                      ID: {faculty.employeeCode}
                    </span>
                  )}
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#01202B]">{faculty.name}</h1>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="flex items-start gap-3 rounded-2xl bg-[#F8FAF8] border border-slate-200 p-4">
                <GraduationCap className="h-5 w-5 text-[#2E9E44] shrink-0" />
                <div>
                  <div className="text-xs font-bold text-slate-500">Qualification</div>
                  <div className="font-semibold text-[#01202B]">{faculty.qualification}</div>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl bg-[#F8FAF8] border border-slate-200 p-4">
                <Clock className="h-5 w-5 text-[#2E9E44] shrink-0" />
                <div>
                  <div className="text-xs font-bold text-slate-500">Availability</div>
                  <div className="font-semibold text-[#01202B]">{faculty.availability}</div>
                </div>
              </div>
            </div>

            <p className="text-[15px] text-slate-700 leading-relaxed">{faculty.bio}</p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link href="/guru-connect" className="btn-primary">
                <MessageSquare className="h-4 w-4" /> Message via Guru Connect
              </Link>
              <Link href="/guru-quick-meet" className="btn-accent">
                <Calendar className="h-4 w-4" /> Book 1-on-1 Quick Meet
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
