import { Router, Response } from "express";
import { prisma, IssueStatus, IssuePriority } from "@syncforge/database";
import { requireAuth } from "../middleware/auth";
import {
  requireWorkspaceMember,
  TenantRequest,
} from "../middleware/tenant";

const router = Router({ mergeParams: true }); // exposes :workspaceId and :projectId

/**
 * GET /api/workspaces/:workspaceId/projects/:projectId/issues
 * Fetches all issues for a project with optional status/priority filters.
 */
router.get(
  "/",
  requireAuth,
  requireWorkspaceMember,
  async (req: TenantRequest, res: Response): Promise<void> => {
    const { projectId } = req.params;
    const status = req.query.status as IssueStatus | undefined;
    const priority = req.query.priority as IssuePriority | undefined;

    try {
      // First verify the project belongs to this workspace (prevents cross-tenant reads)
      const project = await prisma.project.findFirst({
        where: { id: projectId as string, workspaceId: req.workspaceId as string },
      });

      if (!project) {
        res.status(404).json({ error: "Project not found." });
        return;
      }

      const issues = await prisma.issue.findMany({
        where: {
          projectId: projectId as string,
          ...(status && { status }),
          ...(priority && { priority }),
        },
        include: {
          assignee: { select: { id: true, name: true, avatarUrl: true } },
          reporter: { select: { id: true, name: true, avatarUrl: true } },
        },
        orderBy: { createdAt: "desc" },
      });

      res.json(issues);
    } catch (err) {
      console.error("[GET /issues]", err);
      res.status(500).json({ error: "Internal server error." });
    }
  }
);

/**
 * POST /api/workspaces/:workspaceId/issues
 * Creates a new issue inside a project that belongs to this workspace.
 */
router.post(
  "/",
  requireAuth,
  requireWorkspaceMember,
  async (req: TenantRequest, res: Response): Promise<void> => {
    const { title, description, projectId, assigneeId, status, priority } =
      req.body as {
        title: string;
        description?: string;
        projectId: string;
        assigneeId?: string;
        status?: IssueStatus;
        priority?: IssuePriority;
      };

    const reporterId = req.user!.id;

    if (!title || !projectId) {
      res.status(400).json({ error: "title and projectId are required." });
      return;
    }

    try {
      // Verify project belongs to this workspace
      const project = await prisma.project.findFirst({
        where: { id: projectId, workspaceId: req.workspaceId as string },
      });

      if (!project) {
        res.status(404).json({ error: "Project not found in this workspace." });
        return;
      }

      const issue = await prisma.issue.create({
        data: {
          title,
          description,
          projectId,
          reporterId,
          assigneeId,
          status: status ?? "TODO",
          priority: priority ?? "MEDIUM",
        },
        include: {
          assignee: { select: { id: true, name: true, avatarUrl: true } },
          reporter: { select: { id: true, name: true, avatarUrl: true } },
          project: { select: { id: true, name: true, key: true } },
        },
      });

      res.status(201).json(issue);
    } catch (err) {
      console.error("[POST /issues]", err);
      res.status(500).json({ error: "Internal server error." });
    }
  }
);

export default router;
