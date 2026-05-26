"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton } from "@clerk/nextjs";

interface SidebarProps {
  workspaceSlug: string;
}

const NAV_ITEMS = [
  { icon: "⬡", label: "Dashboard", href: "" },
  { icon: "◈", label: "Issues", href: "/issues" },
  { icon: "▦", label: "Projects", href: "/projects" },
  { icon: "⌁", label: "Members", href: "/members" },
  { icon: "⚙", label: "Settings", href: "/settings" },
];

export function Sidebar({ workspaceSlug }: SidebarProps) {
  const pathname = usePathname();
  const base = `/${workspaceSlug}`;

  return (
    <nav className="sidebar" aria-label="Main navigation">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">⚡</div>
        SyncForge
      </div>

      {/* Workspace Switcher */}
      <button className="workspace-switcher" type="button" aria-label="Switch workspace">
        <div className="workspace-avatar">
          {workspaceSlug.slice(0, 2).toUpperCase()}
        </div>
        <span className="workspace-name">{workspaceSlug}</span>
        <span className="workspace-chevron">⌄</span>
      </button>

      {/* Nav */}
      <span className="sidebar-section-label">Workspace</span>
      {NAV_ITEMS.map((item) => {
        const href = `${base}${item.href}`;
        const isActive = item.href === ""
          ? pathname === base
          : pathname.startsWith(`${base}${item.href}`);

        return (
          <Link
            key={item.label}
            href={href}
            className={`sidebar-nav-item ${isActive ? "active" : ""}`}
            aria-current={isActive ? "page" : undefined}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </Link>
        );
      })}

      {/* Bottom — user */}
      <div className="sidebar-bottom">
        <div style={{ padding: "8px 10px", display: "flex", alignItems: "center", gap: "10px" }}>
          <UserButton afterSignOutUrl="/sign-in" />
          <span className="text-sm text-muted">Account</span>
        </div>
      </div>
    </nav>
  );
}
