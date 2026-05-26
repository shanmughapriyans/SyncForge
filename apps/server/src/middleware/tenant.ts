import { Response, NextFunction } from "express";
import { prisma } from "@syncforge/database";
import { AuthenticatedRequest } from "./auth";

export interface TenantRequest extends AuthenticatedRequest {
  workspaceId?: string;
}

/**
 * Multi-tenancy guard — verifies that the authenticated user is an active
 * member of the workspace identified by the X-Workspace-Id request header.
 *
 * Must be used AFTER requireAuth in the middleware chain.
 */
export async function requireWorkspaceMember(
  req: TenantRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  const workspaceId = req.headers["x-workspace-id"] as string;
  const userId = req.user?.id; // Attached by requireAuth

  if (!workspaceId || !userId) {
    res.status(401).json({ error: "Unauthorized: context missing." });
    return;
  }

  const membership = await prisma.workspaceMember.findUnique({
    where: {
      workspaceId_userId: { workspaceId, userId },
    },
  });

  if (!membership) {
    res
      .status(403)
      .json({ error: "You do not have access to this workspace." });
    return;
  }

  req.workspaceId = workspaceId;
  next();
}
