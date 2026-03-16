import { useState, useEffect, useCallback } from "react";
import { supabase } from "../lib/supabase";
import { User } from "@supabase/supabase-js";
import { 
  BloodPressureReading, 
  BloodSugarReading, 
  WeightReading,
  LabResult,
  UltrasoundImage
} from "../data/medicalRecordsData";

export function useMeasurements(user: User | null) {
  const [bpReadings, setBpReadings] = useState<BloodPressureReading[]>([]);
  const [sugarReadings, setSugarReadings] = useState<BloodSugarReading[]>([]);
  const [weightReadings, setWeightReadings] = useState<WeightReading[]>([]);
  const [labResults, setLabResults] = useState<LabResult[]>([]);
  const [ultrasounds, setUltrasounds] = useState<UltrasoundImage[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchBP = useCallback(async () => {
    if (!user) return;
    const { data, error } = await supabase
      .from("blood_pressure")
      .select("*")
      .eq("user_id", user.id)
      .order("date", { ascending: false });
    if (!error && data) {
      setBpReadings(data.map(d => ({
        id: d.id,
        date: new Date(d.date),
        systolic: d.systolic,
        diastolic: d.diastolic,
        heartRate: d.heart_rate,
        notes: d.notes
      })));
    }
  }, [user]);

  const fetchSugar = useCallback(async () => {
    if (!user) return;
    const { data, error } = await supabase
      .from("blood_sugar")
      .select("*")
      .eq("user_id", user.id)
      .order("date", { ascending: false });
    if (!error && data) {
      setSugarReadings(data.map(d => ({
        id: d.id,
        date: new Date(d.date),
        value: d.value,
        type: d.type,
        notes: d.notes
      })));
    }
  }, [user]);

  const fetchWeight = useCallback(async () => {
    if (!user) return;
    const { data, error } = await supabase
      .from("weight_readings")
      .select("*")
      .eq("user_id", user.id)
      .order("date", { ascending: false });
    if (!error && data) {
      setWeightReadings(data.map(d => ({
        id: d.id,
        date: new Date(d.date),
        weight: d.weight,
        week: d.week,
        notes: d.notes
      })));
    }
  }, [user]);

  const fetchLabs = useCallback(async () => {
    if (!user) return;
    const { data, error } = await supabase
      .from("lab_results")
      .select("*")
      .eq("user_id", user.id)
      .order("date", { ascending: false });
    if (!error && data) {
      setLabResults(data.map(d => ({
        id: d.id,
        date: new Date(d.date),
        testName: d.test_name,
        category: d.category,
        results: d.results,
        doctorNotes: d.doctor_notes,
        fileUri: d.file_uri
      })));
    }
  }, [user]);

  const fetchUltrasounds = useCallback(async () => {
    if (!user) return;
    const { data, error } = await supabase
      .from("ultrasound_images")
      .select("*")
      .eq("user_id", user.id)
      .order("date", { ascending: false });
    if (!error && data) {
      setUltrasounds(data.map(d => ({
        id: d.id,
        date: new Date(d.date),
        week: d.week,
        imageUri: d.image_uri,
        notes: d.notes,
        measurements: d.measurements
      })));
    }
  }, [user]);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    await Promise.all([
      fetchBP(), 
      fetchSugar(), 
      fetchWeight(),
      fetchLabs(),
      fetchUltrasounds()
    ]);
    setLoading(false);
  }, [fetchBP, fetchSugar, fetchWeight, fetchLabs, fetchUltrasounds]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const addBP = async (reading: Omit<BloodPressureReading, "id">) => {
    if (!user) return;
    const { error } = await supabase
      .from("blood_pressure")
      .insert([{
        user_id: user.id,
        date: reading.date.toISOString(),
        systolic: reading.systolic,
        diastolic: reading.diastolic,
        heart_rate: reading.heartRate,
        notes: reading.notes
      }]);
    if (!error) fetchBP();
    return error;
  };

  const addSugar = async (reading: Omit<BloodSugarReading, "id">) => {
    if (!user) return;
    const { error } = await supabase
      .from("blood_sugar")
      .insert([{
        user_id: user.id,
        date: reading.date.toISOString(),
        value: reading.value,
        type: reading.type,
        notes: reading.notes
      }]);
    if (!error) fetchSugar();
    return error;
  };

  const addWeight = async (reading: Omit<WeightReading, "id">) => {
    if (!user) return;
    const { error } = await supabase
      .from("weight_readings")
      .insert([{
        user_id: user.id,
        date: reading.date.toISOString(),
        weight: reading.weight,
        week: reading.week,
        notes: reading.notes
      }]);
    if (!error) fetchWeight();
    return error;
  };

  const addLabResult = async (result: Omit<LabResult, "id">) => {
    if (!user) return;
    const { error } = await supabase
      .from("lab_results")
      .insert([{
        user_id: user.id,
        date: result.date.toISOString(),
        test_name: result.testName,
        category: result.category,
        results: result.results,
        doctor_notes: result.doctorNotes,
        file_uri: result.fileUri
      }]);
    if (!error) fetchLabs();
    return error;
  };

  const addUltrasound = async (image: Omit<UltrasoundImage, "id">) => {
    if (!user) return;
    const { error } = await supabase
      .from("ultrasound_images")
      .insert([{
        user_id: user.id,
        date: image.date.toISOString(),
        week: image.week,
        image_uri: image.imageUri,
        notes: image.notes,
        measurements: image.measurements
      }]);
    if (!error) fetchUltrasounds();
    return error;
  };

  return {
    bpReadings,
    sugarReadings,
    weightReadings,
    labResults,
    ultrasounds,
    loading,
    addBP,
    addSugar,
    addWeight,
    addLabResult,
    addUltrasound,
    refetch: fetchAll
  };
}
