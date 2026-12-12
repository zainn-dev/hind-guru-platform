import { AdminApp } from "../../components/admin/AdminApp";
import { AdminLogin } from "../../components/admin/AdminLogin";
import { adminLoginAvailable, isAdmin } from "../../lib/server/auth";
import { getSettings } from "../../lib/server/data";
import { storeConfigured } from "../../lib/server/store";
import { mailConfigured } from "../../lib/server/mail";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await isAdmin())) return <AdminLogin available={adminLoginAvailable()} />;
  return (
    <AdminApp
      initialSettings={await getSettings()}
      setup={{
        database: storeConfigured(),
        google: Boolean(process.env.GOOGLE_PLACES_API_KEY && process.env.GOOGLE_PLACE_ID),
        analytics: Boolean(process.env.NEXT_PUBLIC_GA_ID),
        pixel: Boolean(process.env.NEXT_PUBLIC_META_PIXEL_ID),
        webhook: Boolean(process.env.LEAD_WEBHOOK_URL),
        email: mailConfigured(),
      }}
    />
  );
}
