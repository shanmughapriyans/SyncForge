import type { Metadata } from "next";

export const metadata: Metadata = { title: "Dashboard" };

interface DashboardPageProps {
  params: Promise<{ workspaceSlug: string }>;
}

const STAT_CARDS = [
  { icon: "📋", label: "Open Issues", value: "—" },
  { icon: "🚀", label: "In Progress", value: "—" },
  { icon: "✅", label: "Completed", value: "—" },
  { icon: "👥", label: "Members", value: "—" },
];

export default async function DashboardPage({ params }: DashboardPageProps) {
  const { workspaceSlug } = await params;

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">
            Overview of{" "}
            <span style={{ color: "var(--accent-mid)" }}>{workspaceSlug}</span>
          </p>
        </div>
      </div>

      <div className="page-body">
        {/* Stats */}
        <div className="stats-grid">
          {STAT_CARDS.map((s) => (
            <div key={s.label} className="stat-card">
              <span className="stat-icon">{s.icon}</span>
              <span className="stat-label">{s.label}</span>
              <span className="stat-value">{s.value}</span>
            </div>
          ))}
        </div>

        {/* Activity placeholder */}
        <div className="card" style={{ padding: "40px", textAlign: "center" }}>
          <div className="empty-state">
            <span className="empty-icon">📊</span>
            <p className="empty-title">Analytics coming in Phase 2</p>
            <p className="empty-desc">
              Charts, velocity metrics, and burndown graphs will appear here
              once your team starts tracking issues.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
