import { Router, type IRouter } from "express";
import { supabase } from "../lib/supabase.js";
import {
  CreatePromotionBody,
  UpdatePromotionBody,
  GetPromotionParams,
  UpdatePromotionParams,
  DeletePromotionParams,
  ListPromotionsQueryParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/promotions", async (req, res): Promise<void> => {
  const queryParams = ListPromotionsQueryParams.safeParse(req.query);
  if (!queryParams.success) {
    res.status(400).json({ error: queryParams.error.message });
    return;
  }

  let query = supabase
    .from("promotions")
    .select("*, merchant:merchants(*)")
    .order("created_at", { ascending: false });

  if (queryParams.data.merchant_id) {
    query = query.eq("merchant_id", queryParams.data.merchant_id);
  }

  if (queryParams.data.is_active !== undefined) {
    query = query.eq("is_active", queryParams.data.is_active);
  }

  const { data, error } = await query;

  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }

  res.json(data ?? []);
});

router.post("/promotions", async (req, res): Promise<void> => {
  const userId = req.headers["x-user-id"] as string | undefined;
  if (!userId) {
    res.status(401).json({ error: "Não autenticado" });
    return;
  }

  const { data: merchant } = await supabase
    .from("merchants")
    .select("id")
    .eq("user_id", userId)
    .single();

  if (!merchant) {
    res.status(400).json({ error: "Crie um perfil de comerciante primeiro" });
    return;
  }

  const parsed = CreatePromotionBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { data, error } = await supabase
    .from("promotions")
    .insert({ ...parsed.data, merchant_id: merchant.id, is_active: parsed.data.is_active ?? true })
    .select("*, merchant:merchants(*)")
    .single();

  if (error) {
    res.status(400).json({ error: error.message });
    return;
  }

  res.status(201).json(data);
});

router.get("/promotions/:id", async (req, res): Promise<void> => {
  const params = GetPromotionParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const { data, error } = await supabase
    .from("promotions")
    .select("*, merchant:merchants(*)")
    .eq("id", params.data.id)
    .single();

  if (error || !data) {
    res.status(404).json({ error: "Promoção não encontrada" });
    return;
  }

  res.json(data);
});

router.patch("/promotions/:id", async (req, res): Promise<void> => {
  const userId = req.headers["x-user-id"] as string | undefined;
  if (!userId) {
    res.status(401).json({ error: "Não autenticado" });
    return;
  }

  const params = UpdatePromotionParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdatePromotionBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { data: merchant } = await supabase
    .from("merchants")
    .select("id")
    .eq("user_id", userId)
    .single();

  if (!merchant) {
    res.status(403).json({ error: "Acesso negado" });
    return;
  }

  const { data, error } = await supabase
    .from("promotions")
    .update(parsed.data)
    .eq("id", params.data.id)
    .eq("merchant_id", merchant.id)
    .select("*, merchant:merchants(*)")
    .single();

  if (error || !data) {
    res.status(404).json({ error: "Promoção não encontrada" });
    return;
  }

  res.json(data);
});

router.delete("/promotions/:id", async (req, res): Promise<void> => {
  const userId = req.headers["x-user-id"] as string | undefined;
  if (!userId) {
    res.status(401).json({ error: "Não autenticado" });
    return;
  }

  const params = DeletePromotionParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const { data: merchant } = await supabase
    .from("merchants")
    .select("id")
    .eq("user_id", userId)
    .single();

  if (!merchant) {
    res.status(403).json({ error: "Acesso negado" });
    return;
  }

  const { error } = await supabase
    .from("promotions")
    .delete()
    .eq("id", params.data.id)
    .eq("merchant_id", merchant.id);

  if (error) {
    res.status(404).json({ error: "Promoção não encontrada" });
    return;
  }

  res.sendStatus(204);
});

export default router;
