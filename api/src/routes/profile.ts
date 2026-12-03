import { Router } from "express";
import { prisma } from "../prisma";
import { requireAuth, AuthRequest } from "../middleware/auth";

const router = Router();

function serializeProfile(profile: any) {
  if (!profile) return null;
  return {
    id: profile.id,
    name: profile.name,
    lmp_date: profile.lmpDate instanceof Date
      ? profile.lmpDate.toISOString().slice(0, 10)
      : profile.lmpDate,
    edd: profile.edd instanceof Date ? profile.edd.toISOString().slice(0, 10) : profile.edd,
    current_week: profile.currentWeek,
    is_first_pregnancy: profile.isFirstPregnancy,
    previous_pregnancies: profile.previousPregnancies,
    weight: profile.weight != null ? Number(profile.weight) : null,
    height: profile.height != null ? Number(profile.height) : null,
    medical_conditions: profile.medicalConditions ?? [],
    onboarding_completed: profile.onboardingCompleted,
  };
}

router.get("/", requireAuth, async (req: AuthRequest, res) => {
  const profile = await prisma.userProfile.findUnique({ where: { id: req.user!.id } });
  if (!profile) return res.status(404).json({ error: "الملف غير موجود" });
  return res.json(serializeProfile(profile));
});

router.put("/", requireAuth, async (req: AuthRequest, res) => {
  const body = req.body ?? {};
  const data: Record<string, unknown> = {};

  if (body.name !== undefined) data.name = body.name;
  if (body.lmp_date !== undefined) data.lmpDate = new Date(body.lmp_date);
  if (body.edd !== undefined) data.edd = new Date(body.edd);
  if (body.current_week !== undefined) data.currentWeek = Number(body.current_week);
  if (body.is_first_pregnancy !== undefined) data.isFirstPregnancy = Boolean(body.is_first_pregnancy);
  if (body.previous_pregnancies !== undefined) data.previousPregnancies = Number(body.previous_pregnancies);
  if (body.weight !== undefined) data.weight = body.weight;
  if (body.height !== undefined) data.height = body.height;
  if (body.medical_conditions !== undefined) data.medicalConditions = body.medical_conditions;
  if (body.onboarding_completed !== undefined) data.onboardingCompleted = Boolean(body.onboarding_completed);

  const profile = await prisma.userProfile.upsert({
    where: { id: req.user!.id },
    create: {
      id: req.user!.id,
      ...(data as any),
    },
    update: data as any,
  });

  return res.json(serializeProfile(profile));
});

export default router;
