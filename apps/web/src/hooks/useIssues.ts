import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

export interface Issue {
  id: string;
  title: string;
  description?: string | null;
  status: "BACKLOG" | "TODO" | "IN_PROGRESS" | "IN_REVIEW" | "DONE";
  priority: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
  projectId: string;
  assigneeId?: string | null;
  reporterId: string;
  createdAt: string;
  updatedAt: string;
  assignee?: { id: string; name: string | null; avatarUrl: string | null } | null;
  reporter?: { id: string; name: string | null; avatarUrl: string | null } | null;
}

export interface CreateIssuePayload {
  title: string;
  description?: string;
  priority?: Issue["priority"];
  assigneeId?: string;
}

function workspaceHeaders(workspaceId: string) {
  return { "x-workspace-id": workspaceId };
}

// ── Fetch issues ─────────────────────────────────────────────────────────────

export function useIssues(workspaceId: string, projectId: string) {
  return useQuery<Issue[]>({
    queryKey: ["issues", workspaceId, projectId],
    queryFn: async () => {
      const { data } = await axios.get(
        `${API_URL}/api/workspaces/${workspaceId}/projects/${projectId}/issues`,
        { headers: workspaceHeaders(workspaceId) }
      );
      return data;
    },
    enabled: Boolean(workspaceId && projectId),
  });
}

// ── Create issue ─────────────────────────────────────────────────────────────

export function useCreateIssue(workspaceId: string, projectId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: CreateIssuePayload) => {
      const { data } = await axios.post(
        `${API_URL}/api/workspaces/${workspaceId}/issues`,
        { ...payload, projectId },
        { headers: workspaceHeaders(workspaceId) }
      );
      return data as Issue;
    },
    onSuccess: () => {
      // Invalidate so the issue list refetches with the new entry
      queryClient.invalidateQueries({
        queryKey: ["issues", workspaceId, projectId],
      });
    },
  });
}
