import { Router, type IRouter } from "express";
import { supabase } from "../lib/supabase.js";
import {
  CreateMerchantBody,
  UpdateMerchantBody,
  GetMerchantParams,
  UpdateMerchantParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/merchants/me", async (req, res): Promise<void> => {
  const userId = req.headers["x-user-id"] as string | undefined;
  if (!userId) {
    res.status(401).json({ error: "Não autenticado" });
    return;
  }

  const { data, error } = await supabase
    .from("merchants")
    .select("*")
    .eq("user_id", userId)
    .single();

  if (error || !data) {
    res.status(404).json({ error: "Perfil não encontrado" });
    return;
  }

  res.json(data);
});

router.get("/merchants", async (_req, res): Promise<void> => {
  const { data, error } = await supabase.from("merchants").select("*").order("created_at", { ascending: false });

  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }

  res.json(data ?? []);
});

router.post("/merchants", async (req, res): Promise<void> => {
  const userId = req.headers["x-user-id"] as string | undefined;
  if (!userId) {
    res.status(401).json({ error: "Não autenticado" });
    return;
  }

  const parsed = CreateMerchantBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { data, error } = await supabase
    .from("merchants")
    .insert({ ...parsed.data, user_id: userId })
    .select()
    .single();

  if (error) {
    res.status(400).json({ error: error.message });
    return;
  }

  res.status(201).json(data);
});

router.get("/merchants/:id", async (req, res): Promise<void> => {
  const params = GetMerchantParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const { data, error } = await supabase
    .from("merchants")
    .select("*")
    .eq("id", params.data.id)
    .single();

  if (error || !data) {
    res.status(404).json({ error: "Comerciante não encontrado" });
    return;
  }

  res.json(data);
});

router.patch("/merchants/:id", async (req, res): Promise<void> => {
  const userId = req.headers["x-user-id"] as string | undefined;
  if (!userId) {
    res.status(401).json({ error: "Não autenticado" });
    return;
  }

  const params = UpdateMerchantParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateMerchantBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { data, error } = await supabase
    .from("merchants")
    .update(parsed.data)
    .eq("id", params.data.id)
    .eq("user_id", userId)
    .select()
    .single();

  if (error || !data) {
    res.status(404).json({ error: "Comerciante não encontrado" });
    return;
  }

  res.json(data);
});

export default router;
