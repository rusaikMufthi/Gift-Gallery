"use client";

import * as React from "react";
import {
  BarChart3,
  TrendingUp,
  PieChart,
  RefreshCw,
  Zap,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getAffiliateAnalyticsData, AffiliateAnalyticsData } from "@/services/admin.service";

export default function AdminAnalyticsPage() {
  const [loading, setLoading] = React.useState(true);
  const [data, setData] = React.useState<AffiliateAnalyticsData | null>(null);
  const [hoveredDay, setHoveredDay] = React.useState<{ day: string; clicks: number; revenue: number } | null>(null);

  const loadAnalytics = React.useCallback(async () => {
    setLoading(true);
    const result = await getAffiliateAnalyticsData();
    setData(result);
    setLoading(false);
  }, []);

  React.useEffect(() => {
    loadAnalytics();
  }, [loadAnalytics]);

  const maxClicks = Math.max(...(data?.weeklyTrend.map((d) => d.clicks) || [1]), 1);

  return (
    <div className="space-y-8 hero-glow">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-display tracking-tight flex items-center gap-2">
            <BarChart3 className="w-7 h-7 text-primary" /> Affiliate Outbound Analytics
          </h1>
          <p className="text-muted-foreground text-sm">
            Real-time click velocity, merchant share, conversion channels, and revenue metrics from Supabase.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={loadAnalytics} disabled={loading} className="text-xs shrink-0">
          <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${loading ? "animate-spin" : ""}`} /> Refresh Analytics
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="glass border-border/60 shadow-soft">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-semibold uppercase text-muted-foreground">7-Day Total Outbound Clicks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-display">{data?.totalClicks7Days || 0}</div>
            <p className="text-xs text-emerald-500 font-medium flex items-center gap-1 mt-1">
              <TrendingUp className="w-3.5 h-3.5" /> Real-time referral tracking
            </p>
          </CardContent>
        </Card>

        <Card className="glass border-border/60 shadow-soft">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-semibold uppercase text-muted-foreground">Top Referral Channel</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-display text-primary line-clamp-1">
              {data?.topChannelName || "No Clicks Recorded"}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {data?.topChannelShare ? `Generates ${data.topChannelShare}% of outbound traffic` : "Awaiting outbound clicks"}
            </p>
          </CardContent>
        </Card>

        <Card className="glass border-border/60 shadow-soft">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-semibold uppercase text-muted-foreground">Est. 7-Day Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-display text-emerald-600 dark:text-emerald-400">
              {data?.estRevenue7Days || "£0.00"}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Calculated from merchant commission rates</p>
          </CardContent>
        </Card>
      </div>

      {/* Visual Analytics Graphs Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* 1. Interactive 7-Day Outbound Click Trend Area/Bar Graph */}
        <Card className="lg:col-span-8 glass border-border/60 shadow-glow backdrop-blur-xl">
          <CardHeader>
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <Zap className="w-4 h-4 text-primary" /> Outbound Click & Revenue Trend
                </CardTitle>
                <CardDescription>Real daily referral click performance from Supabase clicks table.</CardDescription>
              </div>
              {hoveredDay && (
                <div className="text-right text-xs bg-secondary/80 px-3 py-1.5 rounded-lg border border-border">
                  <span className="font-bold text-foreground">{hoveredDay.day}: </span>
                  <span className="text-primary font-bold">{hoveredDay.clicks} Clicks </span>
                  <span className="text-emerald-500 font-semibold">(Est. £{hoveredDay.revenue.toFixed(2)})</span>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="h-64 w-full flex items-end justify-between gap-2 sm:gap-4 pt-8 pb-2 px-2 border-b border-border/60">
              {(data?.weeklyTrend || []).map((d) => {
                const heightPercent = maxClicks > 0 ? Math.round((d.clicks / maxClicks) * 100) : 0;
                const isHighest = d.clicks === maxClicks && maxClicks > 0;

                return (
                  <div
                    key={d.day}
                    onMouseEnter={() => setHoveredDay(d)}
                    onMouseLeave={() => setHoveredDay(null)}
                    className="flex-1 flex flex-col items-center gap-2 h-full justify-end group cursor-pointer"
                  >
                    <div className="text-[10px] font-bold text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                      {d.clicks}
                    </div>

                    <div className="w-full relative flex items-end justify-center h-full">
                      <div
                        style={{ height: `${Math.max(heightPercent, 6)}%` }}
                        className={`w-full max-w-[42px] rounded-t-lg transition-all duration-300 group-hover:scale-105 shadow-md ${
                          d.clicks === 0
                            ? "bg-secondary/40"
                            : isHighest
                            ? "bg-gradient-to-t from-primary to-accent"
                            : "bg-primary/40 group-hover:bg-primary/70"
                        }`}
                      />
                    </div>

                    <span className="text-xs font-semibold text-muted-foreground group-hover:text-foreground">
                      {d.day}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-gradient-to-r from-primary to-accent" /> Live Supabase Referral Volume
              </span>
              <span>Total Recorded Clicks: <strong className="text-foreground">{data?.totalClicks7Days || 0} Clicks</strong></span>
            </div>
          </CardContent>
        </Card>

        {/* 2. Merchant Referral Share Breakdown */}
        <Card className="lg:col-span-4 glass border-border/60 shadow-soft">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <PieChart className="w-4 h-4 text-accent" /> Merchant Share
            </CardTitle>
            <CardDescription>Real click distribution by partner store.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-8 bg-muted/60 rounded-xl animate-pulse" />
                ))}
              </div>
            ) : (data?.merchantShares || []).length === 0 ? (
              <div className="text-center py-8 text-xs text-muted-foreground border border-dashed border-border rounded-xl">
                No merchant clicks recorded yet.
              </div>
            ) : (
              (data?.merchantShares || []).map((m) => (
                <div key={m.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-foreground">{m.name}</span>
                    <span className="font-bold text-muted-foreground">{m.percentage}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-secondary/50 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${m.color} transition-all duration-500`}
                      style={{ width: `${Math.max(m.percentage, 4)}%` }}
                    />
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      {/* Traffic Channel Performance & Live Outbound Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Conversion Channels */}
        <Card className="lg:col-span-5 glass border-border/60 shadow-soft">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Conversion Channels</CardTitle>
            <CardDescription>Where users are finding outbound gift links.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-12 bg-muted/60 rounded-xl animate-pulse" />
                ))}
              </div>
            ) : (data?.channelShares || []).length === 0 ? (
              <div className="text-center py-8 text-xs text-muted-foreground border border-dashed border-border rounded-xl">
                No traffic channel data yet.
              </div>
            ) : (
              (data?.channelShares || []).map((c) => (
                <div key={c.channel} className="p-3 rounded-xl bg-secondary/30 border border-border/40 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{c.icon}</span>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{c.channel}</p>
                      <p className="text-xs text-muted-foreground">{c.clicks} clicks recorded</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="font-bold text-xs">
                    {c.share}%
                  </Badge>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Live Outbound Click Feed */}
        <Card className="lg:col-span-7 glass border-border/60 shadow-soft">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Live Outbound Click Feed</CardTitle>
            <CardDescription>Real-time log of user redirects from Supabase PostgreSQL.</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-14 bg-muted/60 rounded-xl animate-pulse" />
                ))}
              </div>
            ) : (data?.liveClickFeed || []).length === 0 ? (
              <div className="text-center py-8 text-xs text-muted-foreground border border-dashed border-border rounded-xl">
                No outbound click events recorded in Supabase yet.
              </div>
            ) : (
              <div className="space-y-3">
                {(data?.liveClickFeed || []).map((log) => (
                  <div key={log.id} className="p-3 rounded-xl bg-secondary/30 border border-border/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div>
                      <p className="font-semibold text-foreground text-sm">{log.product}</p>
                      <div className="text-muted-foreground mt-0.5 flex items-center gap-1.5 flex-wrap">
                        <span>Merchant: <span className="font-medium text-foreground">{log.merchant}</span></span>
                        <span>•</span>
                        <span>Source: <Badge variant="outline" className="text-[10px]">{log.source}</Badge></span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-right shrink-0">
                      <span className="font-mono text-primary bg-primary/10 px-2 py-1 rounded">{log.path}</span>
                      <span className="text-muted-foreground">{log.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
