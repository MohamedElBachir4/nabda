"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function logPeriod(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  const logDate = formData.get("log_date") as string;
  const flowIntensity = formData.get("flow_intensity") as string;
  const notes = formData.get("notes") as string;

  const { error } = await supabase.from("period_logs").upsert(
    {
      user_id: user.id,
      log_date: logDate,
      flow_intensity: flowIntensity || null,
      notes: notes || null,
    },
    {
      onConflict: "user_id,log_date",
    },
  );

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard");
  return { success: true };
}

export async function logMood(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  const logDate = formData.get("log_date") as string;
  const mood = formData.get("mood") as string;
  const intensity = parseInt(formData.get("intensity") as string);
  const notes = formData.get("notes") as string;

  const { error } = await supabase.from("moods").insert({
    user_id: user.id,
    log_date: logDate,
    mood,
    intensity,
    notes: notes || null,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard");
  return { success: true };
}

export async function logSymptom(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  const logDate = formData.get("log_date") as string;
  const symptom = formData.get("symptom") as string;
  const severity = parseInt(formData.get("severity") as string);
  const notes = formData.get("notes") as string;

  const { error } = await supabase.from("symptoms").insert({
    user_id: user.id,
    log_date: logDate,
    symptom,
    severity,
    notes: notes || null,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard");
  return { success: true };
}

export async function startNewCycle(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  const startDate = formData.get("start_date") as string;

  // Get the last cycle to update its end_date
  const { data: lastCycle } = await supabase
    .from("cycles")
    .select("*")
    .eq("user_id", user.id)
    .is("end_date", null)
    .order("start_date", { ascending: false })
    .limit(1)
    .single();

  if (lastCycle) {
    // Update last cycle
    const startDateObj = new Date(startDate);
    const lastStartDate = new Date(lastCycle.start_date);
    const cycleLength = Math.floor(
      (startDateObj.getTime() - lastStartDate.getTime()) /
        (1000 * 60 * 60 * 24),
    );

    await supabase
      .from("cycles")
      .update({
        end_date: startDate,
        cycle_length: cycleLength,
      })
      .eq("id", lastCycle.id);
  }

  // Create new cycle
  const { error } = await supabase.from("cycles").insert({
    user_id: user.id,
    start_date: startDate,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard");
  return { success: true };
}
