import type { Metadata } from "next";
import { IssueBoard } from "@/components/issues/issue-board";

export const metadata: Metadata = { title: "Issues" };

interface ProjectPageProps {
  params: Promise<{ workspaceSlug: string; projectId: string }>;
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { workspaceSlug, projectId } = await params;

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Issues</h1>
          <p className="page-subtitle">
            Project{" "}
            <span style={{ color: "var(--accent-mid)", fontFamily: "monospace" }}>
              {projectId}
            </span>
          </p>
        </div>
      </div>
      <div className="page-body">
        <IssueBoard workspaceSlug={workspaceSlug} projectId={projectId} />
      </div>
    </>
  );
}
