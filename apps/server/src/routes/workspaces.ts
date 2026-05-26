import { Router, Response } from "express";
import { prisma } from "@syncforge/database";
import { requireAuth, AuthenticatedRequest } from "../middleware/auth";

const router = Router();

/**
 * POST /api/workspaces
 * Creates a new workspace and automatically adds the creator as ADMIN.
 */
router.post(
  "/",
  requireAuth,
  async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    const { name, slug } = req.body as { name: string; slug: string };
    const userId = req.user!.id;

    if (!name || !slug) {
      res.status(400).json({ error: "name and slug are required." });
      return;
    }

    // Validate slug format: lowercase letters, numbers, hyphens only
    if (!/^[a-z0-9-]+$/.test(slug)) {
      res.status(400).json({
        error: "slug must only contain lowercase letters, numbers, and hyphens.",
      });
      return;
    }

    try {
      const workspace = await prisma.workspace.create({
        data: {
          name,
          slug,
          members: {
            create: {
              userId,
              role: "ADMIN",
            },
          },
        },
        include: {
          members: true,
        },
      });

      res.status(201).json(workspace);
    } catch (err: unknown) {
      // Handle unique constraint violation on slug
      if (
        typeof err === "object" &&
        err !== null &&
        "code" in err &&
        (err as { code: string }).code === "P2002"
      ) {
        res.status(409).json({ error: "A workspace with that slug already exists." });
        return;
      }
      console.error("[POST /workspaces]", err);
      res.status(500).json({ error: "Internal server error." });
    }
  }
);

export default router;
