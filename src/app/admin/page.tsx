import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase-server";
import AdminLogout from "./logout-button";
export default async function AdminDashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    redirect("/admin/login");
  }
  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <div className="rounded-2xl border-2 border-ink bg-white p-8 shadow-lg">
        <h1 className="text-4xl font-extrabold">Admin Dashboard</h1>
        <p className="mt-3 text-lg">Welcome to Cartoon World Admin Panel!</p>
        <p className="mt-2 text-sm text-gray-600">Logged in: {user.email}</p>
        <AdminLogout />
        <div className="mt-8 rounded-xl border-2 border-ink bg-paper p-6">
          <h2 className="text-2xl font-bold">Video Management</h2>
          <p className="mt-2">এখানে YouTube ভিডিও যোগ ও পরিচালনা করতে পারবে।</p>
        </div>
      </div>
    </main>
  );
}
