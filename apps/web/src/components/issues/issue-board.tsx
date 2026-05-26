"use client";

import { useState } from "react";
import { useIssues, Issue } from "@/hooks/useIssues";
import { CreateIssueModal } from "./create-issue-modal";

interface IssueBoardProps {
  workspaceSlug: string;
  projectId: string;
}

const STATUS_LABELS: Record<Issue["status"], string> = {
  BACKLOG: "Backlog",
  TODO: "Todo",
  IN_PROGRESS: "In Progress",
  IN_REVIEW: "In Review",
  DONE: "Done",
};

const STATUS_CLASS: Record<Issue["status"], string> = {
  BACKLOG: "badge-backlog",
  TODO: "badge-todo",
  IN_PROGRESS: "badge-progress",
  IN_REVIEW: "badge-review",
  DONE: "badge-done",
};

const PRIORITY_LABELS: Record<Issue["priority"], string> = {
  LOW: "Low",
  MEDIUM: "Medium",
  HIGH: "High",
  URGENT: "Urgent",
};

const PRIORITY_CLASS: Record<Issue["priority"], string> = {
  LOW: "badge-low",
  MEDIUM: "badge-medium",
  HIGH: "badge-high",
  URGENT: "badge-urgent",
};

const PRIORITY_ICON: Record<Issue["priority"], string> = {
  LOW: "↓",
  MEDIUM: "→",
  HIGH: "↑",
  URGENT: "⚠",
};

export function IssueBoard({ workspaceSlug, projectId }: IssueBoardProps) {
  const [showModal, setShowModal] = useState(false);
  const { data: issues, isLoading, isError } = useIssues(workspaceSlug, projectId);

  return (
    <>
      {/* Toolbar */}
      <div className="flex items-center justify-between" style={{ marginBottom: 16 }}>
        <div className="flex gap-2">
          <button className="btn btn-ghost btn-sm" type="button">All Issues</button>
          <button className="btn btn-ghost btn-sm" type="button">Active</button>
          <button className="btn btn-ghost btn-sm" type="button">Backlog</button>
        </div>
        <button
          id="create-issue-btn"
          className="btn btn-primary btn-sm"
          type="button"
          onClick={() => setShowModal(true)}
        >
          + New Issue
        </button>
      </div>

      {/* Table */}
      <div className="issue-table-container">
        {isLoading && (
          <div style={{ padding: "32px" }}>
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="skeleton"
                style={{ height: 44, marginBottom: 8, opacity: 1 - i * 0.15 }}
              />
            ))}
          </div>
        )}

        {isError && (
          <div className="empty-state">
            <span className="empty-icon">⚠️</span>
            <p className="empty-title">Failed to load issues</p>
            <p className="empty-desc">
              Check that the backend server is running and your environment variables are set.
            </p>
          </div>
        )}

        {!isLoading && !isError && issues?.length === 0 && (
          <div className="empty-state">
            <span className="empty-icon">📭</span>
            <p className="empty-title">No issues yet</p>
            <p className="empty-desc">
              Create the first issue in this project to start tracking work.
            </p>
            <button
              className="btn btn-primary"
              type="button"
              onClick={() => setShowModal(true)}
              style={{ marginTop: 8 }}
            >
              + New Issue
            </button>
          </div>
        )}

        {!isLoading && !isError && issues && issues.length > 0 && (
          <table className="issue-table" aria-label="Issues table">
            <thead>
              <tr>
                <th style={{ width: 80 }}>ID</th>
                <th>Title</th>
                <th style={{ width: 120 }}>Status</th>
                <th style={{ width: 110 }}>Priority</th>
                <th style={{ width: 130 }}>Assignee</th>
                <th style={{ width: 110 }}>Created</th>
              </tr>
            </thead>
            <tbody>
              {issues.map((issue) => (
                <tr key={issue.id} tabIndex={0} aria-label={issue.title}>
                  <td>
                    <span className="issue-id">
                      #{issue.id.slice(0, 6).toUpperCase()}
                    </span>
                  </td>
                  <td>
                    <span className="issue-title">{issue.title}</span>
                    {issue.description && (
                      <p
                        className="text-muted text-sm truncate"
                        style={{ marginTop: 2, maxWidth: 360 }}
                      >
                        {issue.description}
                      </p>
                    )}
                  </td>
                  <td>
                    <span className={`badge ${STATUS_CLASS[issue.status]}`}>
                      {STATUS_LABELS[issue.status]}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${PRIORITY_CLASS[issue.priority]}`}>
                      {PRIORITY_ICON[issue.priority]}{" "}
                      {PRIORITY_LABELS[issue.priority]}
                    </span>
                  </td>
                  <td>
                    {issue.assignee ? (
                      <span className="text-sm">{issue.assignee.name ?? "—"}</span>
                    ) : (
                      <span className="text-muted text-sm">Unassigned</span>
                    )}
                  </td>
                  <td>
                    <span className="text-muted text-sm">
                      {new Date(issue.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal && (
        <CreateIssueModal
          workspaceId={workspaceSlug}
          projectId={projectId}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}
