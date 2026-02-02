import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import ProfileSettings from "@/components/settings/profile-settings";

export default async function SettingsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  // Get profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-gray-50 to-pink-50 rounded-2xl p-8 border border-gray-200">
        <h1 className="text-4xl font-bold mb-2 text-gray-900">Settings</h1>
        <p className="text-lg text-gray-600">
          Manage your profile and preferences
        </p>
      </div>

      <ProfileSettings
        user={user}
        profile={profile || {
          full_name: user.user_metadata?.full_name || "",
          average_cycle_length: 28,
          average_period_length: 5,
        }}
      />
    </div>
  );
}
