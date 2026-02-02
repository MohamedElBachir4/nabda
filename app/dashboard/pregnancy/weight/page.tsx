import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import WeightTracker from "@/components/pregnancy/weight-tracker";

export default async function WeightPage() {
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

  // Get all weight records
  const { data: weights } = await supabase
    .from("pregnancy_weights")
    .select("*")
    .eq("pregnancy_id", pregnancy.id)
    .order("date", { ascending: true });

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-blue-50 to-purple-100 rounded-2xl p-8 border border-blue-200">
        <h1 className="text-4xl font-bold mb-2 text-gray-900">Weight Tracking</h1>
        <p className="text-lg text-gray-600">
          Monitor your pregnancy weight gain
        </p>
      </div>

      <WeightTracker
        pregnancyId={pregnancy.id}
        currentWeek={pregnancy.current_week || 4}
        weights={weights || []}
      />
    </div>
  );
}
