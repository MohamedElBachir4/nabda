import { Router } from "express";
import { prisma } from "../prisma";
import { requireAuth, AuthRequest } from "../middleware/auth";

const router = Router();

router.get("/blood-pressure", requireAuth, async (req: AuthRequest, res) => {
  const rows = await prisma.bloodPressure.findMany({
    where: { userId: req.user!.id },
    orderBy: { date: "desc" },
  });
  return res.json(
    rows.map((d) => ({
      id: d.id,
      user_id: d.userId,
      date: d.date.toISOString(),
      systolic: d.systolic,
      diastolic: d.diastolic,
      heart_rate: d.heartRate,
      notes: d.notes,
    })),
  );
});

router.post("/blood-pressure", requireAuth, async (req: AuthRequest, res) => {
  const { date, systolic, diastolic, heart_rate, notes } = req.body ?? {};
  const row = await prisma.bloodPressure.create({
    data: {
      userId: req.user!.id,
      date: date ? new Date(date) : new Date(),
      systolic: Number(systolic),
      diastolic: Number(diastolic),
      heartRate: heart_rate != null ? Number(heart_rate) : null,
      notes: notes ?? null,
    },
  });
  return res.status(201).json({
    id: row.id,
    date: row.date.toISOString(),
    systolic: row.systolic,
    diastolic: row.diastolic,
    heart_rate: row.heartRate,
    notes: row.notes,
  });
});

router.get("/blood-sugar", requireAuth, async (req: AuthRequest, res) => {
  const rows = await prisma.bloodSugar.findMany({
    where: { userId: req.user!.id },
    orderBy: { date: "desc" },
  });
  return res.json(
    rows.map((d) => ({
      id: d.id,
      date: d.date.toISOString(),
      value: d.value,
      type: d.type,
      notes: d.notes,
    })),
  );
});

router.post("/blood-sugar", requireAuth, async (req: AuthRequest, res) => {
  const { date, value, type, notes } = req.body ?? {};
  const row = await prisma.bloodSugar.create({
    data: {
      userId: req.user!.id,
      date: date ? new Date(date) : new Date(),
      value: Number(value),
      type,
      notes: notes ?? null,
    },
  });
  return res.status(201).json({
    id: row.id,
    date: row.date.toISOString(),
    value: row.value,
    type: row.type,
    notes: row.notes,
  });
});

router.get("/weight", requireAuth, async (req: AuthRequest, res) => {
  const rows = await prisma.weightReading.findMany({
    where: { userId: req.user!.id },
    orderBy: { date: "desc" },
  });
  return res.json(
    rows.map((d) => ({
      id: d.id,
      date: d.date.toISOString(),
      weight: d.weight,
      week: d.week,
      notes: d.notes,
    })),
  );
});

router.post("/weight", requireAuth, async (req: AuthRequest, res) => {
  const { date, weight, week, notes } = req.body ?? {};
  const row = await prisma.weightReading.create({
    data: {
      userId: req.user!.id,
      date: date ? new Date(date) : new Date(),
      weight: Number(weight),
      week: week != null ? Number(week) : null,
      notes: notes ?? null,
    },
  });
  return res.status(201).json({
    id: row.id,
    date: row.date.toISOString(),
    weight: row.weight,
    week: row.week,
    notes: row.notes,
  });
});

router.get("/labs", requireAuth, async (req: AuthRequest, res) => {
  const rows = await prisma.labResult.findMany({
    where: { userId: req.user!.id },
    orderBy: { date: "desc" },
  });
  return res.json(
    rows.map((d) => ({
      id: d.id,
      date: d.date.toISOString(),
      test_name: d.testName,
      category: d.category,
      results: d.results,
      doctor_notes: d.doctorNotes,
      file_uri: d.fileUri,
    })),
  );
});

router.post("/labs", requireAuth, async (req: AuthRequest, res) => {
  const { date, test_name, category, results, doctor_notes, file_uri } = req.body ?? {};
  const row = await prisma.labResult.create({
    data: {
      userId: req.user!.id,
      date: date ? new Date(date) : new Date(),
      testName: test_name,
      category: category ?? null,
      results: results ?? null,
      doctorNotes: doctor_notes ?? null,
      fileUri: file_uri ?? null,
    },
  });
  return res.status(201).json({
    id: row.id,
    date: row.date.toISOString(),
    test_name: row.testName,
    category: row.category,
    results: row.results,
    doctor_notes: row.doctorNotes,
    file_uri: row.fileUri,
  });
});

router.get("/ultrasounds", requireAuth, async (req: AuthRequest, res) => {
  const rows = await prisma.ultrasoundImage.findMany({
    where: { userId: req.user!.id },
    orderBy: { date: "desc" },
  });
  return res.json(
    rows.map((d) => ({
      id: d.id,
      date: d.date.toISOString(),
      week: d.week,
      image_uri: d.imageUri,
      notes: d.notes,
      measurements: d.measurements,
    })),
  );
});

router.post("/ultrasounds", requireAuth, async (req: AuthRequest, res) => {
  const { date, week, image_uri, notes, measurements } = req.body ?? {};
  const row = await prisma.ultrasoundImage.create({
    data: {
      userId: req.user!.id,
      date: date ? new Date(date) : new Date(),
      week: week != null ? Number(week) : null,
      imageUri: image_uri ?? null,
      notes: notes ?? null,
      measurements: measurements ?? null,
    },
  });
  return res.status(201).json({
    id: row.id,
    date: row.date.toISOString(),
    week: row.week,
    image_uri: row.imageUri,
    notes: row.notes,
    measurements: row.measurements,
  });
});

export default router;
