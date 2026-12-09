import type { Metadata } from "next";
import { getCourses } from "../../../lib/server/siteContent";

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const course = (await getCourses()).find((c) => c.slug === params.slug);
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
