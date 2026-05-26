import { Router } from "express";
import workspacesRouter from "./workspaces";
import projectsRouter from "./projects";
import issuesRouter from "./issues";

const router = Router();

// POST /api/workspaces
router.use("/workspaces", workspacesRouter);

// GET  /api/workspaces/:workspaceId/projects
// POST /api/workspaces/:workspaceId/projects
router.use("/workspaces/:workspaceId/projects", projectsRouter);

// GET  /api/workspaces/:workspaceId/projects/:projectId/issues
router.use(
  "/workspaces/:workspaceId/projects/:projectId/issues",
  issuesRouter
);

// POST /api/workspaces/:workspaceId/issues
router.use("/workspaces/:workspaceId/issues", issuesRouter);

export default router;
