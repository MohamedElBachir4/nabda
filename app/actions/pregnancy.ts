"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function createPregnancy(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  const dueDate = formData.get("due_date") as string;
  const conceptionDate = formData.get("conception_date") as string;
  const notes = formData.get("notes") as string;

  // Calculate current week based on due date
  const dueDateObj = new Date(dueDate);
  const today = new Date();
  const daysUntilDue = Math.ceil(
    (dueDateObj.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );
  const currentWeek = Math.max(1, Math.min(40, 40 - Math.floor(daysUntilDue / 7)));
  const currentTrimester = currentWeek <= 12 ? 1 : currentWeek <= 27 ? 2 : 3;

  const { data, error } = await supabase
    .from("pregnancies")
    .insert({
      user_id: user.id,
      due_date: dueDate,
      conception_date: conceptionDate || null,
      current_week: currentWeek,
      current_trimester: currentTrimester,
      notes: notes || null,
    })
    .select()
    .single();

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard/pregnancy");
  return { success: true, data };
}

export async function updatePregnancy(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  const pregnancyId = formData.get("pregnancy_id") as string;
  const dueDate = formData.get("due_date") as string;
  const status = formData.get("status") as string;
  const notes = formData.get("notes") as string;

  // Calculate current week based on due date
  const dueDateObj = new Date(dueDate);
  const today = new Date();
  const daysUntilDue = Math.ceil(
    (dueDateObj.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );
  const currentWeek = Math.max(1, Math.min(40, 40 - Math.floor(daysUntilDue / 7)));
  const currentTrimester = currentWeek <= 12 ? 1 : currentWeek <= 27 ? 2 : 3;

  const { error } = await supabase
    .from("pregnancies")
    .update({
      due_date: dueDate,
      status: status as "active" | "completed" | "loss",
      current_week: currentWeek,
      current_trimester: currentTrimester,
      notes: notes || null,
    })
    .eq("id", pregnancyId)
    .eq("user_id", user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard/pregnancy");
  return { success: true };
}

export async function getActivePregnancy() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  const { data, error } = await supabase
    .from("pregnancies")
    .select("*")
    .eq("user_id", user.id)
    .eq("status", "active")
    .order("created_at", { ascending: false })
    .limit(1)
    .single();

  if (error && error.code !== "PGRST116") {
    return { error: error.message };
  }

  return { data };
}

export async function createAppointment(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  const pregnancyId = formData.get("pregnancy_id") as string;
  const appointmentDate = formData.get("appointment_date") as string;
  const appointmentType = formData.get("appointment_type") as string;
  const doctorName = formData.get("doctor_name") as string;
  const location = formData.get("location") as string;
  const notes = formData.get("notes") as string;

  const { error } = await supabase.from("appointments").insert({
    pregnancy_id: pregnancyId,
    user_id: user.id,
    appointment_date: appointmentDate,
    appointment_type: appointmentType || null,
    doctor_name: doctorName || null,
    location: location || null,
    notes: notes || null,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard/pregnancy");
  return { success: true };
}

export async function updateAppointment(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  const appointmentId = formData.get("appointment_id") as string;
  const completed = formData.get("completed") === "true";

  const { error } = await supabase
    .from("appointments")
    .update({ completed })
    .eq("id", appointmentId)
    .eq("user_id", user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard/pregnancy");
  return { success: true };
}

export async function deleteAppointment(appointmentId: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  const { error } = await supabase
    .from("appointments")
    .delete()
    .eq("id", appointmentId)
    .eq("user_id", user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard/pregnancy");
  return { success: true };
}

export async function logKickCount(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  const pregnancyId = formData.get("pregnancy_id") as string;
  const count = parseInt(formData.get("count") as string);
  const timeToTenKicks = formData.get("time_to_ten_kicks")
    ? parseInt(formData.get("time_to_ten_kicks") as string)
    : null;
  const startTime = formData.get("start_time") as string;
  const endTime = formData.get("end_time") as string;
  const notes = formData.get("notes") as string;

  const { error } = await supabase.from("kick_counts").insert({
    pregnancy_id: pregnancyId,
    user_id: user.id,
    count,
    time_to_ten_kicks: timeToTenKicks,
    start_time: startTime || null,
    end_time: endTime || null,
    notes: notes || null,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard/pregnancy");
  return { success: true };
}

export async function logContraction(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  const pregnancyId = formData.get("pregnancy_id") as string;
  const startTime = formData.get("start_time") as string;
  const endTime = formData.get("end_time") as string;
  const intensity = formData.get("intensity")
    ? parseInt(formData.get("intensity") as string)
    : null;
  const notes = formData.get("notes") as string;

  // Calculate duration if both times provided
  let durationSeconds = null;
  if (startTime && endTime) {
    const start = new Date(startTime);
    const end = new Date(endTime);
    durationSeconds = Math.floor((end.getTime() - start.getTime()) / 1000);
  }

  const { error } = await supabase.from("contractions").insert({
    pregnancy_id: pregnancyId,
    user_id: user.id,
    start_time: startTime,
    end_time: endTime || null,
    duration_seconds: durationSeconds,
    intensity,
    notes: notes || null,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard/pregnancy");
  return { success: true };
}

export async function updateContraction(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  const contractionId = formData.get("contraction_id") as string;
  const endTime = formData.get("end_time") as string;
  const intensity = formData.get("intensity")
    ? parseInt(formData.get("intensity") as string)
    : null;

  // Get start time to calculate duration
  const { data: contraction } = await supabase
    .from("contractions")
    .select("start_time")
    .eq("id", contractionId)
    .single();

  let durationSeconds = null;
  if (contraction && endTime) {
    const start = new Date(contraction.start_time);
    const end = new Date(endTime);
    durationSeconds = Math.floor((end.getTime() - start.getTime()) / 1000);
  }

  const { error } = await supabase
    .from("contractions")
    .update({
      end_time: endTime,
      duration_seconds: durationSeconds,
      intensity,
    })
    .eq("id", contractionId)
    .eq("user_id", user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard/pregnancy");
  return { success: true };
}

export async function logPregnancyWeight(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  const pregnancyId = formData.get("pregnancy_id") as string;
  const weightKg = parseFloat(formData.get("weight_kg") as string);
  const date = formData.get("date") as string;
  const notes = formData.get("notes") as string;

  // Get current week from pregnancy
  const { data: pregnancy } = await supabase
    .from("pregnancies")
    .select("current_week")
    .eq("id", pregnancyId)
    .single();

  const { error } = await supabase.from("pregnancy_weights").insert({
    pregnancy_id: pregnancyId,
    user_id: user.id,
    weight_kg: weightKg,
    date: date || new Date().toISOString().split("T")[0],
    week: pregnancy?.current_week || null,
    notes: notes || null,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard/pregnancy");
  return { success: true };
}
