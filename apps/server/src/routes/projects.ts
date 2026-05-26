import { Router, Response } from "express";
import { prisma } from "@syncforge/database";
import { requireAuth } from "../middleware/auth";
import {
  requireWorkspaceMember,
  TenantRequest,
} from "../middleware/tenant";

const router = Router({ mergeParams: true }); // mergeParams exposes :workspaceId

/**
 * GET /api/workspaces/:workspaceId/projects
 * Lists all projects in the workspace.
 */
router.get(
  "/",
  requireAuth,
  requireWorkspaceMember,
  async (req: TenantRequest, res: Response): Promise<void> => {
    try {
      const projects = await prisma.project.findMany({
        where: { workspaceId: req.workspaceId! },
        orderBy: { createdAt: "desc" },
      });
      res.json(projects);
    } catch (err) {
      console.error("[GET /projects]", err);
      res.status(500).json({ error: "Internal server error." });
    }
  }
);

/**
 * POST /api/workspaces/:workspaceId/projects
 * Creates a new project in the workspace.
 */
router.post(
  "/",
  requireAuth,
  requireWorkspaceMember,
  async (req: TenantRequest, res: Response): Promise<void> => {
    const { name, key } = req.body as { name: string; key: string };

    if (!name || !key) {
      res.status(400).json({ error: "name and key are required." });
      return;
    }

    // key must be uppercase letters only (e.g. "PROJ")
    if (!/^[A-Z]+$/.test(key)) {
      res
        .status(400)
        .json({ error: "key must be uppercase letters only (e.g. PROJ)." });
      return;
    }

    try {
      const project = await prisma.project.create({
        data: {
          name,
          key: key.toUpperCase(),
          workspaceId: req.workspaceId!,
        },
      });
      res.status(201).json(project);
    } catch (err) {
      console.error("[POST /projects]", err);
      res.status(500).json({ error: "Internal server error." });
    }
  }
);

export default router;
