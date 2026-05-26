"use client";

import { useState } from "react";
import { useCreateIssue, CreateIssuePayload } from "@/hooks/useIssues";

interface CreateIssueModalProps {
  workspaceId: string;
  projectId: string;
  onClose: () => void;
}

const PRIORITIES = ["LOW", "MEDIUM", "HIGH", "URGENT"] as const;

export function CreateIssueModal({
  workspaceId,
  projectId,
  onClose,
}: CreateIssueModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] =
    useState<CreateIssuePayload["priority"]>("MEDIUM");

  const { mutate, isPending } = useCreateIssue(workspaceId, projectId);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;

    mutate(
      { title: title.trim(), description: description.trim() || undefined, priority },
      { onSuccess: onClose }
    );
  }

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="create-issue-title">
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title" id="create-issue-title">New Issue</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="issue-title">Title *</label>
            <input
              id="issue-title"
              className="form-input"
              placeholder="What needs to be done?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="issue-description">Description</label>
            <textarea
              id="issue-description"
              className="form-textarea"
              placeholder="Add more context (optional)..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="issue-priority">Priority</label>
            <select
              id="issue-priority"
              className="form-select"
              value={priority}
              onChange={(e) =>
                setPriority(e.target.value as CreateIssuePayload["priority"])
              }
            >
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {p.charAt(0) + p.slice(1).toLowerCase()}
                </option>
              ))}
            </select>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={onClose}
              disabled={isPending}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isPending || !title.trim()}
            >
              {isPending ? (
                <><span className="spinner" style={{ width: 14, height: 14 }} /> Creating…</>
              ) : (
                "Create Issue"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
