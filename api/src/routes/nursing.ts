import { Router } from "express";
import { prisma } from "../prisma";
import { requireAuth, AuthRequest } from "../middleware/auth";

const router = Router();

function serialize(r: any) {
  return {
    id: r.id,
    user_id: r.userId,
    started_at: r.startedAt.toISOString(),
    duration_minutes: r.durationMinutes,
    side: r.side,
    created_at: r.createdAt.toISOString(),
  };
}

router.get("/", requireAuth, async (req: AuthRequest, res) => {
  const rows = await prisma.nursingSession.findMany({
    where: { userId: req.user!.id },
    orderBy: { startedAt: "desc" },
  });
  return res.json(rows.map(serialize));
});

router.post("/", requireAuth, async (req: AuthRequest, res) => {
  const { started_at, duration_minutes, side } = req.body ?? {};
  const row = await prisma.nursingSession.create({
    data: {
      userId: req.user!.id,
      startedAt: new Date(started_at),
      durationMinutes: Number(duration_minutes),
      side,
    },
  });
  return res.status(201).json(serialize(row));
});

router.delete("/:id", requireAuth, async (req: AuthRequest, res) => {
  const existing = await prisma.nursingSession.findFirst({
    where: { id: String(req.params.id), userId: req.user!.id },
  });
  if (!existing) return res.status(404).json({ error: "غير موجود" });
  await prisma.nursingSession.delete({ where: { id: existing.id } });
  return res.status(204).send();
});

export default router;
