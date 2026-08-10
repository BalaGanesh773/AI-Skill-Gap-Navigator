"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  UploadCloud,
  Target,
  Map,
  BookOpen,
  Hammer,
  Mic,
  MessageSquareText,
  Settings,
  User,
  Compass
} from "lucide-react";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/upload-resume", label: "Upload Resume", icon: UploadCloud },
  { href: "/skill-gap", label: "Skill Gap Analysis", icon: Target },
  { href: "/roadmap", label: "Career Roadmap", icon: Map },
  { href: "/resources", label: "Resources", icon: BookOpen },
  { href: "/projects", label: "Projects", icon: Hammer },
  { href: "/mock-interview", label: "Mock Interview", icon: Mic },
  { href: "/career-coach", label: "AI Career Coach", icon: MessageSquareText },
  { href: "/profile", label: "Profile", icon: User },
  { href: "/settings", label: "Settings", icon: Settings }
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 border-r border-border/60 bg-card/40 p-4 md:block">
      <Link href="/" className="mb-6 flex items-center gap-2 px-2 font-semibold">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Compass size={18} />
        </span>
        Skill Navigator
      </Link>
      <nav className="flex flex-col gap-1">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-muted/10 hover:text-foreground",
                active && "bg-primary/10 text-primary"
              )}
            >
              <Icon size={18} />
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
