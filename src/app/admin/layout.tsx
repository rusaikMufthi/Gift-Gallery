"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  BarChart3,
  Users,
  MessageSquare,
  ArrowLeft,
  Gift,
  ShieldCheck,
  ChevronRight,
  Megaphone,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const adminNav = [
  { title: "Overview", href: "/admin", icon: LayoutDashboard },
  { title: "Products Catalog", href: "/admin/products", icon: Package },
  { title: "Advertisement Banners", href: "/admin/advertisements", icon: Megaphone },
  { title: "Affiliate Analytics", href: "/admin/analytics", icon: BarChart3 },
  { title: "User Sessions & Audit", href: "/admin/users", icon: Users },
  { title: "Messages & Subscriptions", href: "/admin/messages", icon: MessageSquare },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row">
      {/* Admin Sidebar */}
      <aside className="w-full md:w-64 border-r border-border bg-card/40 backdrop-blur-xl p-4 flex flex-col justify-between shrink-0">
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-border">
            <Link href="/" className="flex items-center gap-2 font-bold">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-primary to-accent text-white">
                <Gift className="h-4 w-4" />
              </span>
              <span className="font-display tracking-tight text-sm">Gift Gallery</span>
            </Link>
            <span className="px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-[10px] font-bold text-primary flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              ADMIN
            </span>
          </div>

          <nav className="space-y-1">
            {adminNav.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                    active
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                  )}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{item.title}</span>
                  </div>
                  {active && <ChevronRight className="w-4 h-4 opacity-70" />}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 border-t border-border mt-6">
          <Button asChild variant="outline" size="sm" className="w-full justify-start text-xs gap-2">
            <Link href="/">
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Main Store
            </Link>
          </Button>
        </div>
      </aside>

      {/* Main Admin Content Area */}
      <main className="flex-1 p-6 lg:p-8 max-w-7xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
}
