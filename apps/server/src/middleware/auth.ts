import { Request, Response, NextFunction } from "express";
import { clerkMiddleware, getAuth } from "@clerk/express";

export interface AuthenticatedRequest extends Request {
  user?: { id: string };
}

/**
 * Clerk middleware — validates the Bearer token in the Authorization header
 * and attaches the verified user identity to req.user.
 *
 * Mount this before any route that requires authentication.
 */
export const clerkAuth = clerkMiddleware();

/**
 * Guard that rejects requests without a verified Clerk session.
 * Use after clerkAuth in the middleware chain.
 */
export function requireAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  const { userId } = getAuth(req);

  if (!userId) {
    res.status(401).json({ error: "Authentication required." });
    return;
  }

  // Attach a normalised user object so downstream middleware can use req.user.id
  req.user = { id: userId };
  next();
}
