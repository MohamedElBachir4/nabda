"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function updateProfile(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  const fullName = formData.get("full_name") as string;
  const averageCycleLength = parseInt(formData.get("average_cycle_length") as string);
  const averagePeriodLength = parseInt(formData.get("average_period_length") as string);

  // Update profile in database
  const { error: profileError } = await supabase
    .from("profiles")
    .update({
      full_name: fullName || null,
      average_cycle_length: averageCycleLength || 28,
      average_period_length: averagePeriodLength || 5,
    })
    .eq("id", user.id);

  if (profileError) {
    return { error: profileError.message };
  }

  // Update auth metadata
  const { error: authError } = await supabase.auth.updateUser({
    data: { full_name: fullName },
  });

  if (authError) {
    return { error: authError.message };
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/settings");
  return { success: true };
}

export async function getProfile() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (error) {
    return { error: error.message };
  }

  return { data };
}

export async function deleteAccount() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  // Delete user data (cascades due to foreign keys)
  // Delete pregnancies and related data
  await supabase.from("pregnancies").delete().eq("user_id", user.id);
  // Delete cycle data
  await supabase.from("cycles").delete().eq("user_id", user.id);
  await supabase.from("period_logs").delete().eq("user_id", user.id);
  await supabase.from("moods").delete().eq("user_id", user.id);
  await supabase.from("symptoms").delete().eq("user_id", user.id);
  await supabase.from("ai_insights").delete().eq("user_id", user.id);
  await supabase.from("chat_messages").delete().eq("user_id", user.id);
  // Delete profile
  await supabase.from("profiles").delete().eq("id", user.id);

  // Note: Actual user deletion requires admin SDK
  // This clears all user data

  return { success: true };
}

export async function exportUserData() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  // Gather all user data
  const [
    { data: profile },
    { data: cycles },
    { data: periodLogs },
    { data: moods },
    { data: symptoms },
    { data: pregnancies },
    { data: appointments },
    { data: kickCounts },
    { data: contractions },
    { data: weights },
  ] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user.id).single(),
    supabase.from("cycles").select("*").eq("user_id", user.id),
    supabase.from("period_logs").select("*").eq("user_id", user.id),
    supabase.from("moods").select("*").eq("user_id", user.id),
    supabase.from("symptoms").select("*").eq("user_id", user.id),
    supabase.from("pregnancies").select("*").eq("user_id", user.id),
    supabase.from("appointments").select("*").eq("user_id", user.id),
    supabase.from("kick_counts").select("*").eq("user_id", user.id),
    supabase.from("contractions").select("*").eq("user_id", user.id),
    supabase.from("pregnancy_weights").select("*").eq("user_id", user.id),
  ]);

  const exportData = {
    exportedAt: new Date().toISOString(),
    profile,
    cycles,
    periodLogs,
    moods,
    symptoms,
    pregnancies,
    appointments,
    kickCounts,
    contractions,
    weights,
  };

  return { data: exportData };
}
