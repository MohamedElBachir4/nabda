import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import KickCounter from "@/components/pregnancy/kick-counter";

export default async function KicksPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  // Get active pregnancy
  const { data: pregnancy } = await supabase
    .from("pregnancies")
    .select("*")
    .eq("user_id", user.id)
    .eq("status", "active")
    .order("created_at", { ascending: false })
    .limit(1)
    .single();

  if (!pregnancy) {
    redirect("/dashboard/pregnancy");
  }

  // Get recent kick count sessions
  const { data: kickSessions } = await supabase
    .from("kick_counts")
    .select("*")
    .eq("pregnancy_id", pregnancy.id)
    .order("created_at", { ascending: false })
    .limit(10);

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-pink-50 to-purple-100 rounded-2xl p-8 border border-pink-200">
        <h1 className="text-4xl font-bold mb-2 text-gray-900">Kick Counter</h1>
        <p className="text-lg text-gray-600">
          Track your baby&apos;s movements throughout the day
        </p>
      </div>

      <KickCounter
        pregnancyId={pregnancy.id}
        recentSessions={kickSessions || []}
      />
    </div>
  );
}
