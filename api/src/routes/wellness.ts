import { Router } from "express";
import { prisma } from "../prisma";
import { requireAuth, AuthRequest } from "../middleware/auth";

const router = Router();

router.get("/favorites", requireAuth, async (req: AuthRequest, res) => {
  const itemType = (req.query.item_type as string) || "name";
  const rows = await prisma.wellnessFavorite.findMany({
    where: { userId: req.user!.id, itemType },
  });
  return res.json(rows.map((r) => ({ id: r.id, item_id: r.itemId, item_type: r.itemType })));
});

router.post("/favorites", requireAuth, async (req: AuthRequest, res) => {
  const { item_id, item_type } = req.body ?? {};
  const row = await prisma.wellnessFavorite.create({
    data: {
      userId: req.user!.id,
      itemId: item_id,
      itemType: item_type || "name",
    },
  });
  return res.status(201).json({ id: row.id, item_id: row.itemId, item_type: row.itemType });
});

router.delete("/favorites", requireAuth, async (req: AuthRequest, res) => {
  const item_id = (req.query.item_id || req.body?.item_id) as string;
  const item_type = ((req.query.item_type || req.body?.item_type) as string) || "name";
  await prisma.wellnessFavorite.deleteMany({
    where: { userId: req.user!.id, itemId: item_id, itemType: item_type },
  });
  return res.status(204).send();
});

export default router;
