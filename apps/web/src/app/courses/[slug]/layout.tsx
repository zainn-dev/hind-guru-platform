import type { Metadata } from "next";
import { getCourses } from "../../../lib/server/siteContent";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const course = (await getCourses()).find((c) => c.slug === slug);
  if (!course) return { title: "Course" };
  return {
    title: { absolute: `${course.title} | The Hind Guru Academy` },
    description: course.subtitle,
    alternates: { canonical: `/courses/${course.slug}` },
    openGraph: { title: course.title, description: course.subtitle, images: course.thumbnailUrl ? [course.thumbnailUrl] : undefined },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
