"use client";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase-browser";
export default function AdminLogout() {
  const router = useRouter();
  async function logout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/admin/login");
    router.refresh();
  }
  return (
    <button
      onClick={logout}
      className="mt-6 rounded-lg border-2 border-ink bg-coral px-6 py-3 font-bold text-white"
    >
      Logout
    </button>
  );
}
