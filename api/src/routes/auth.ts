import { Router } from "express";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "../prisma";
import { requireAuth, signToken, AuthRequest } from "../middleware/auth";

const router = Router();

const registerSchema = z.object({
  name: z.string().min(1).optional(),
  email: z.string().email(),
  password: z.string().min(6),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

function addDays(date: Date, days: number) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

router.post("/register", async (req, res) => {
  try {
    const body = registerSchema.parse(req.body);
    const email = body.email.toLowerCase().trim();

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return res.status(409).json({ error: "البريد الإلكتروني مستخدم مسبقًا" });
    }

    const passwordHash = await bcrypt.hash(body.password, 10);
    const today = new Date();

    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        profile: {
          create: {
            name: body.name ?? null,
            lmpDate: today,
            edd: addDays(today, 280),
          },
        },
      },
      include: { profile: true },
    });

    const token = signToken({ id: user.id, email: user.email });
    return res.status(201).json({
      token,
      user: { id: user.id, email: user.email },
      profile: serializeProfile(user.profile),
    });
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ error: "بيانات غير صالحة", details: err.flatten() });
    }
    console.error("register error:", err);
    return res.status(500).json({ error: "فشل إنشاء الحساب" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const body = loginSchema.parse(req.body);
    const email = body.email.toLowerCase().trim();

    const user = await prisma.user.findUnique({
      where: { email },
      include: { profile: true },
    });
    if (!user) {
      return res.status(401).json({ error: "البريد أو كلمة المرور غير صحيحة" });
    }

    const ok = await bcrypt.compare(body.password, user.passwordHash);
    if (!ok) {
      return res.status(401).json({ error: "البريد أو كلمة المرور غير صحيحة" });
    }

    const token = signToken({ id: user.id, email: user.email });
    return res.json({
      token,
      user: { id: user.id, email: user.email },
      profile: serializeProfile(user.profile),
    });
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ error: "بيانات غير صالحة", details: err.flatten() });
    }
    console.error("login error:", err);
    return res.status(500).json({ error: "فشل تسجيل الدخول" });
  }
});

router.get("/me", requireAuth, async (req: AuthRequest, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.id },
      include: { profile: true },
    });
    if (!user) return res.status(404).json({ error: "المستخدم غير موجود" });
    return res.json({
      user: { id: user.id, email: user.email },
      profile: serializeProfile(user.profile),
    });
  } catch (err) {
    console.error("me error:", err);
    return res.status(500).json({ error: "فشل جلب بيانات المستخدم" });
  }
});

function serializeProfile(profile: any) {
  if (!profile) return null;
  return {
    id: profile.id,
    name: profile.name,
    lmp_date: profile.lmpDate?.toISOString?.()?.slice(0, 10) ?? profile.lmpDate,
    edd: profile.edd?.toISOString?.()?.slice(0, 10) ?? profile.edd,
    current_week: profile.currentWeek,
    is_first_pregnancy: profile.isFirstPregnancy,
    previous_pregnancies: profile.previousPregnancies,
    weight: profile.weight != null ? Number(profile.weight) : null,
    height: profile.height != null ? Number(profile.height) : null,
    medical_conditions: profile.medicalConditions ?? [],
    onboarding_completed: profile.onboardingCompleted,
  };
}

export default router;
