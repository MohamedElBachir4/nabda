import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import ContractionTimer from "@/components/pregnancy/contraction-timer";

export default async function ContractionsPage() {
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

  // Get recent contractions
  const { data: contractions } = await supabase
    .from("contractions")
    .select("*")
    .eq("pregnancy_id", pregnancy.id)
    .order("start_time", { ascending: false })
    .limit(20);

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-purple-50 to-blue-100 rounded-2xl p-8 border border-purple-200">
        <h1 className="text-4xl font-bold mb-2 text-gray-900">Contraction Timer</h1>
        <p className="text-lg text-gray-600">
          Time your contractions to track labor progress
        </p>
      </div>

      <ContractionTimer
        pregnancyId={pregnancy.id}
        recentContractions={contractions || []}
      />
    </div>
  );
}
