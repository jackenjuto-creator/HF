import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLeadSchema } from "@shared/schema";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "hipotecafacil2024";

function checkAdmin(req: any, res: any): boolean {
  const pwd = req.headers["x-admin-password"] as string;
  if (!pwd || pwd !== ADMIN_PASSWORD) {
    res.status(401).json({ error: "Contraseña incorrecta" });
    return false;
  }
  return true;
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Registrar visita de página
  app.post("/api/page-view", async (req, res) => {
    const { path } = req.body;
    if (typeof path === "string" && path.length > 0) {
      await storage.recordPageView(path);
    }
    res.json({ ok: true });
  });

  // Guardar lead del formulario
  app.post("/api/leads", async (req, res) => {
    const result = insertLeadSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ error: result.error.flatten() });
    }
    const lead = await storage.createLead(result.data);
    res.status(201).json(lead);
  });

  // Admin: estadísticas de visitas
  app.get("/api/admin/stats", async (req, res) => {
    if (!checkAdmin(req, res)) return;
    const stats = await storage.getPageViewStats();
    res.json(stats);
  });

  // Admin: listado de leads
  app.get("/api/admin/leads", async (req, res) => {
    if (!checkAdmin(req, res)) return;
    const leads = await storage.getLeads();
    res.json(leads);
  });

  return httpServer;
}
