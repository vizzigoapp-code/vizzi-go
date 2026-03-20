import { Router, type IRouter } from "express";
import { supabase } from "../lib/supabase.js";
import {
  AdminDeleteMerchantParams,
  AdminDeletePromotionParams,
  AdminUpdatePromotionParams,
  AdminUpdatePromotionBody,
} from "@workspace/api-zod";

const router: IRouter = Router();

const ADMIN_EMAILS = (process.env["ADMIN_EMAILS"] ?? "").split(",").filter(Boolean);

async function isAdmin(userId: string): Promise<boolean> {
  if (ADMIN_EMAILS.length === 0) return false;
  const { data } = await supabase.auth.admin.getUserById(userId);
  if (!data?.user?.email) return false;
  return ADMIN_EMAILS.includes(data.user.email);
}

router.use(async (req, res, next): Promise<void> => {
  const userId = req.headers["x-user-id"] as string | undefined;
  if (!userId) {
    res.status(401).json({ error: "Não autenticado" });
    return;
  }
  const admin = await isAdmin(userId);
  if (!admin) {
    res.status(403).json({ error: "Acesso negado. Apenas administradores." });
    return;
  }
  next();
});

router.get("/admin/merchants", async (_req, res): Promise<void> => {
  const { data, error } = await supabase
    .from("merchants")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }

  res.json(data ?? []);
});

router.get("/admin/promotions", async (_req, res): Promise<void> => {
  const { data, error } = await supabase
    .from("promotions")
    .select("*, merchant:merchants(*)")
    .order("created_at", { ascending: false });

  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }

  res.json(data ?? []);
});

router.delete("/admin/merchants/:id", async (req, res): Promise<void> => {
  const params = AdminDeleteMerchantParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  await supabase.from("promotions").delete().eq("merchant_id", params.data.id);
  await supabase.from("merchants").delete().eq("id", params.data.id);

  res.sendStatus(204);
});

router.delete("/admin/promotions/:id", async (req, res): Promise<void> => {
  const params = AdminDeletePromotionParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const { error } = await supabase.from("promotions").delete().eq("id", params.data.id);
  if (error) {
    res.status(404).json({ error: "Promoção não encontrada" });
    return;
  }

  res.sendStatus(204);
});

router.patch("/admin/promotions/:id", async (req, res): Promise<void> => {
  const params = AdminUpdatePromotionParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = AdminUpdatePromotionBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { data, error } = await supabase
    .from("promotions")
    .update(parsed.data)
    .eq("id", params.data.id)
    .select("*, merchant:merchants(*)")
    .single();

  if (error || !data) {
    res.status(404).json({ error: "Promoção não encontrada" });
    return;
  }

  res.json(data);
});

export default router;
