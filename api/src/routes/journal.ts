import { Router } from "express";
import { prisma } from "../prisma";
import { requireAuth, AuthRequest } from "../middleware/auth";

const router = Router();

function serializeEntry(e: any) {
  return {
    id: e.id,
    date: e.date.toISOString(),
    week: e.week,
    text: e.text,
    mood: e.mood,
    image_url: e.imageUrl,
    voice_url: e.voiceUrl,
  };
}

function serializeLetter(l: any) {
  return {
    id: l.id,
    date: l.date.toISOString(),
    week: l.week,
    message: l.message,
    image_url: l.imageUrl,
    voice_url: l.voiceUrl,
  };
}

router.get("/entries", requireAuth, async (req: AuthRequest, res) => {
  const rows = await prisma.journalEntry.findMany({
    where: { userId: req.user!.id },
    orderBy: { date: "desc" },
  });
  return res.json(rows.map(serializeEntry));
});

router.post("/entries", requireAuth, async (req: AuthRequest, res) => {
  const { date, week, text, mood, image_url, voice_url } = req.body ?? {};
  const weekNum = Number(week);
  const row = await prisma.journalEntry.create({
    data: {
      userId: req.user!.id,
      date: date ? new Date(date) : new Date(),
      week: Number.isFinite(weekNum) && weekNum > 0 ? weekNum : 1,
      text: typeof text === "string" ? text : "",
      mood: mood ?? null,
      imageUrl: image_url ?? null,
      voiceUrl: voice_url ?? null,
    },
  });
  return res.status(201).json(serializeEntry(row));
});

router.delete("/entries/:id", requireAuth, async (req: AuthRequest, res) => {
  const existing = await prisma.journalEntry.findFirst({
    where: { id: String(req.params.id), userId: req.user!.id },
  });
  if (!existing) return res.status(404).json({ error: "غير موجود" });
  await prisma.journalEntry.delete({ where: { id: existing.id } });
  return res.status(204).send();
});

router.get("/letters", requireAuth, async (req: AuthRequest, res) => {
  const rows = await prisma.babyLetter.findMany({
    where: { userId: req.user!.id },
    orderBy: { date: "desc" },
  });
  return res.json(rows.map(serializeLetter));
});

router.post("/letters", requireAuth, async (req: AuthRequest, res) => {
  const { date, week, message, image_url, voice_url } = req.body ?? {};
  if (!message || typeof message !== "string" || !message.trim()) {
    return res.status(400).json({ error: "الرسالة مطلوبة" });
  }
  const weekNum = Number(week);
  const row = await prisma.babyLetter.create({
    data: {
      userId: req.user!.id,
      date: date ? new Date(date) : new Date(),
      week: Number.isFinite(weekNum) && weekNum > 0 ? weekNum : 1,
      message: message.trim(),
      imageUrl: image_url ?? null,
      voiceUrl: voice_url ?? null,
    },
  });
  return res.status(201).json(serializeLetter(row));
});

router.delete("/letters/:id", requireAuth, async (req: AuthRequest, res) => {
  const existing = await prisma.babyLetter.findFirst({
    where: { id: String(req.params.id), userId: req.user!.id },
  });
  if (!existing) return res.status(404).json({ error: "غير موجود" });
  await prisma.babyLetter.delete({ where: { id: existing.id } });
  return res.status(204).send();
});

export default router;
