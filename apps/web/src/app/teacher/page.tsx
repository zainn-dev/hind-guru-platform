import { TeacherApp } from "../../components/teacher/TeacherApp";
import { TeacherLogin } from "../../components/teacher/TeacherLogin";
import { teacherLoginAvailable } from "../../lib/server/auth";
import { mailConfigured } from "../../lib/server/mail";
import { getFaculty } from "../../lib/server/siteContent";
import { safeRead } from "../../lib/server/store";
import { currentTeacher, publicTeacher } from "../../lib/server/teachers";

export const dynamic = "force-dynamic";

export default async function TeacherPage() {
  const teacher = await safeRead(() => currentTeacher(), null);
  if (!teacher) return <TeacherLogin available={teacherLoginAvailable()} />;
  const f = (await getFaculty()).find((x) => x.id === teacher.facultyId);
  return (
    <TeacherApp
      teacher={publicTeacher(teacher)}
      faculty={f ? { name: f.name, subject: f.subject, imageUrl: f.imageUrl, availability: f.availability } : null}
      emailOn={mailConfigured()}
    />
  );
}
