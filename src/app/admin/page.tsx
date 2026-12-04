

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase-server";
import AdminLogout from "./logout-button";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const supabase = await createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    redirect("/admin/login");
  }

  if (user.email?.toLowerCase() !== "sanjoybarman208@gmail.com") {
    redirect("/");
  }

  const { data: admin, error } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (error || !admin) {
    return (
      <main className="p-8">
        <h1 className="text-2xl font-bold">Admin access check failed</h1>
        <p>Please check the admin_users table and permissions.</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <div className="rounded-2xl border-2 border-ink bg-white p-8 shadow-lg">
        <h1 className="text-4xl font-extrabold">Admin Dashboard</h1>
        <p className="mt-3 text-lg">
          Welcome to Cartoon World Admin Panel!
        </p>
        <p className="mt-2 text-sm text-gray-600">
          Logged in: {user.email}
        </p>

        <AdminLogout />

        <div className="mt-8 rounded-xl border-2 border-ink bg-paper p-6">
          <h2 className="text-2xl font-bold">Video Management</h2>
          <a
            href="/admin/videos"
            className="mt-4 inline-block rounded-lg bg-sun px-6 py-3 font-bold"
          >
            Add New Video
          </a>
        </div>
      </div>
    </main>
  );
}
