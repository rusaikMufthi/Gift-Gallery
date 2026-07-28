"use client";

import * as React from "react";
import Link from "next/link";
import { Package, MousePointerClick, Users, DollarSign, ArrowUpRight, TrendingUp, RefreshCw, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getAdminOverviewStats, AdminOverviewData } from "@/services/admin.service";
import type { Product } from "@/types";

export default function AdminDashboardPage() {
  const [loading, setLoading] = React.useState(true);
  const [data, setData] = React.useState<AdminOverviewData | null>(null);

  const loadStats = React.useCallback(async () => {
    setLoading(true);
    const stats = await getAdminOverviewStats();
    setData(stats);
    setLoading(false);
  }, []);

  React.useEffect(() => {
    loadStats();
  }, [loadStats]);

  return (
    <div className="space-y-8 hero-glow">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-display tracking-tight flex items-center gap-2">
            Admin Overview
            <Badge variant="outline" className="text-[10px] text-primary border-primary/30">Live Supabase DB</Badge>
          </h1>
          <p className="text-muted-foreground text-sm">
            Monitor real-time affiliate performance, product catalog metrics, and user activity.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={loadStats} disabled={loading} className="text-xs">
            <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${loading ? "animate-spin" : ""}`} />
            Refresh Data
          </Button>
          <Button asChild variant="gradient" size="sm" className="shadow-sm">
            <Link href="/admin/products/new">
              <Package className="w-4 h-4 mr-2" />
              Add New Product
            </Link>
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="glass border-border/60 shadow-soft">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Total Products
            </CardTitle>
            <Package className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="h-8 w-16 bg-muted rounded animate-pulse" />
            ) : (
              <div className="text-2xl font-bold font-display">{data?.totalProducts || 0}</div>
            )}
            <p className="text-xs text-muted-foreground mt-1">Catalog items</p>
          </CardContent>
        </Card>

        <Card className="glass border-border/60 shadow-soft">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Outbound Clicks
            </CardTitle>
            <MousePointerClick className="w-4 h-4 text-accent" />
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="h-8 w-16 bg-muted rounded animate-pulse" />
            ) : (
              <div className="text-2xl font-bold font-display">{data?.totalClicks.toLocaleString() || 0}</div>
            )}
            <p className="text-xs text-emerald-500 font-medium flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3" /> Live referral tracking
            </p>
          </CardContent>
        </Card>

        <Card className="glass border-border/60 shadow-soft">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Registered Users
            </CardTitle>
            <Users className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="h-8 w-16 bg-muted rounded animate-pulse" />
            ) : (
              <div className="text-2xl font-bold font-display">{data?.totalUsers || 0}</div>
            )}
            <p className="text-xs text-muted-foreground mt-1">Supabase profiles</p>
          </CardContent>
        </Card>

        <Card className="glass border-border/60 shadow-soft">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Est. Commissions
            </CardTitle>
            <DollarSign className="w-4 h-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="h-8 w-20 bg-muted rounded animate-pulse" />
            ) : (
              <div className="text-2xl font-bold font-display text-emerald-600 dark:text-emerald-400">
                {data?.estCommissions || "£0.00"}
              </div>
            )}
            <p className="text-xs text-muted-foreground mt-1">Based on merchant rates</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Access Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Outbound Affiliate Products */}
        <Card className="glass border-border/60 shadow-soft">
          <CardHeader className="flex flex-row items-start justify-between gap-4">
            <div>
              <CardTitle className="text-lg font-semibold">Top Outbound Affiliate Products</CardTitle>
              <CardDescription className="mt-1">Most clicked gift items ranked from Supabase clicks data.</CardDescription>
            </div>
            <Button asChild variant="ghost" size="sm" className="text-xs shrink-0">
              <Link href="/admin/analytics" className="flex items-center gap-1">
                View All <ArrowUpRight className="w-3 h-3" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-12 bg-muted/60 rounded-xl animate-pulse" />
                ))}
              </div>
            ) : data?.topProducts.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-6">No outbound click data recorded yet.</p>
            ) : (
              data?.topProducts.map((item, idx) => (
                <div key={item.product.id} className="flex items-center justify-between p-3 rounded-xl bg-secondary/40 border border-border/40">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-xs text-muted-foreground w-4">#{idx + 1}</span>
                    <div>
                      <p className="text-sm font-semibold line-clamp-1">{item.product.title}</p>
                      <p className="text-xs text-muted-foreground">£{item.product.price.toFixed(2)} • {item.product.merchantSlug}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-primary">{item.clicks} Click{item.clicks > 1 ? "s" : ""}</p>
                    <p className="text-[10px] text-muted-foreground">Est. {item.commissionAmount}</p>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Recent Activity & Audit Logs */}
        <Card className="glass border-border/60 shadow-soft">
          <CardHeader className="flex flex-row items-start justify-between gap-4">
            <div>
              <CardTitle className="text-lg font-semibold">Recent Activity & Audit Logs</CardTitle>
              <CardDescription className="mt-1">Real-time user authentication & outbound click logs.</CardDescription>
            </div>
            <Button asChild variant="ghost" size="sm" className="text-xs shrink-0">
              <Link href="/admin/users" className="flex items-center gap-1">
                Sessions <ArrowUpRight className="w-3 h-3" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-12 bg-muted/60 rounded-xl animate-pulse" />
                ))}
              </div>
            ) : data?.recentActivity.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-6">No recent activity logged yet.</p>
            ) : (
              data?.recentActivity.map((activity) => (
                <div key={activity.id} className="p-3 rounded-xl bg-secondary/40 border border-border/40 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className={`font-semibold ${activity.type === "LOGIN" ? "text-primary" : "text-foreground"}`}>
                      {activity.title}
                    </span>
                    <span className="text-muted-foreground">{activity.timestamp}</span>
                  </div>
                  <p className="text-muted-foreground">{activity.detail}</p>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
