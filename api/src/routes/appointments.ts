import { Router } from "express";
import { prisma } from "../prisma";
import { requireAuth, AuthRequest } from "../middleware/auth";

const router = Router();

function serialize(a: any) {
  return {
    id: a.id,
    user_id: a.userId,
    title: a.title,
    type: a.type,
    date: a.date.toISOString(),
    description: a.description,
    completed: a.completed,
    created_at: a.createdAt.toISOString(),
  };
}

router.get("/", requireAuth, async (req: AuthRequest, res) => {
  const rows = await prisma.appointment.findMany({
    where: { userId: req.user!.id },
    orderBy: { date: "asc" },
  });
  return res.json(rows.map(serialize));
});

router.post("/", requireAuth, async (req: AuthRequest, res) => {
  const { title, type, date, description, completed } = req.body ?? {};
  const row = await prisma.appointment.create({
    data: {
      userId: req.user!.id,
      title,
      type,
      date: new Date(date),
      description: description ?? null,
      completed: Boolean(completed),
    },
  });
  return res.status(201).json(serialize(row));
});

router.patch("/:id", requireAuth, async (req: AuthRequest, res) => {
  const existing = await prisma.appointment.findFirst({
    where: { id: String(req.params.id), userId: req.user!.id },
  });
  if (!existing) return res.status(404).json({ error: "غير موجود" });

  const data: Record<string, unknown> = {};
  if (req.body.completed !== undefined) data.completed = Boolean(req.body.completed);
  if (req.body.title !== undefined) data.title = req.body.title;
  if (req.body.type !== undefined) data.type = req.body.type;
  if (req.body.date !== undefined) data.date = new Date(req.body.date);
  if (req.body.description !== undefined) data.description = req.body.description;

  const row = await prisma.appointment.update({
    where: { id: existing.id },
    data,
  });
  return res.json(serialize(row));
});

router.delete("/:id", requireAuth, async (req: AuthRequest, res) => {
  const existing = await prisma.appointment.findFirst({
    where: { id: String(req.params.id), userId: req.user!.id },
  });
  if (!existing) return res.status(404).json({ error: "غير موجود" });
  await prisma.appointment.delete({ where: { id: existing.id } });
  return res.status(204).send();
});

export default router;
