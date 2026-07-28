"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Megaphone, Plus, Search, Edit, Trash2, ExternalLink, CheckCircle2, AlertCircle, Eye, MousePointerClick, RefreshCw, Power } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  getAllAdvertisements,
  saveAdvertisement,
  toggleAdvertisementStatus,
  deleteAdvertisement,
  AdvertisementRecord,
} from "@/services/advertisement.service";

export default function AdminAdvertisementsPage() {
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [ads, setAds] = React.useState<AdvertisementRecord[]>([]);
  const [search, setSearch] = React.useState("");
  const [toast, setToast] = React.useState<string | null>(null);

  // Modal / Form state
  const [editingAd, setEditingAd] = React.useState<Partial<AdvertisementRecord> | null>(null);
  const [isFormOpen, setIsFormOpen] = React.useState(false);

  const loadAds = React.useCallback(async () => {
    setLoading(true);
    const data = await getAllAdvertisements();
    setAds(data);
    setLoading(false);
  }, []);

  React.useEffect(() => {
    loadAds();
  }, [loadAds]);

  const handleToggle = async (id: string, currentActive: boolean) => {
    const success = await toggleAdvertisementStatus(id, !currentActive);
    if (success) {
      setAds((prev) =>
        prev.map((ad) => (ad.id === id ? { ...ad, active: !currentActive } : ad))
      );
      setToast(`Advertisement banner ${!currentActive ? "activated" : "paused"}.`);
      setTimeout(() => setToast(null), 3000);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this advertisement banner?")) return;

    const success = await deleteAdvertisement(id);
    if (success) {
      setAds((prev) => prev.filter((ad) => ad.id !== id));
      setToast("Advertisement deleted.");
      setTimeout(() => setToast(null), 3000);
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAd?.title || !editingAd?.target_url) return;

    setSaving(true);
    const success = await saveAdvertisement(editingAd as any);
    if (success) {
      setToast(editingAd.id ? "Advertisement updated!" : "New Advertisement banner created!");
      setIsFormOpen(false);
      setEditingAd(null);
      loadAds();
      setTimeout(() => setToast(null), 3000);
    }
    setSaving(false);
  };

  const openNewForm = () => {
    setEditingAd({
      title: "",
      label: "Sponsored",
      format: "leaderboard",
      image_url: "",
      target_url: "https://",
      active: true,
    });
    setIsFormOpen(true);
  };

  const openEditForm = (ad: AdvertisementRecord) => {
    setEditingAd(ad);
    setIsFormOpen(true);
  };

  const filteredAds = ads.filter(
    (ad) =>
      ad.title.toLowerCase().includes(search.toLowerCase()) ||
      ad.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 hero-glow">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-display tracking-tight flex items-center gap-2">
            <Megaphone className="w-7 h-7 text-primary" /> Advertisement & Banner Manager
          </h1>
          <p className="text-muted-foreground text-sm">
            Manage homepage ad slots, sponsored banners, promotional offers, and outbound links.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={loadAds} disabled={loading} className="text-xs">
            <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${loading ? "animate-spin" : ""}`} /> Refresh
          </Button>
          <Button onClick={openNewForm} variant="gradient" size="sm" className="shadow-sm">
            <Plus className="w-4 h-4 mr-2" /> Add Ad Banner
          </Button>
        </div>
      </div>

      {toast && (
        <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Form Modal / Inline Editor */}
      {isFormOpen && editingAd && (
        <Card className="glass border-primary/30 shadow-glow backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-xl font-bold font-display">
              {editingAd.id ? "Edit Advertisement Banner" : "Create New Advertisement Banner"}
            </CardTitle>
            <CardDescription>Configure your homepage advertisement banner, target URL, and format.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="adTitle">Banner Campaign Title *</Label>
                  <Input
                    id="adTitle"
                    value={editingAd.title || ""}
                    onChange={(e) => setEditingAd({ ...editingAd, title: e.target.value })}
                    placeholder="Summer Sale - Up to 40% Off"
                    className="bg-secondary/50 border-border"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="adLabel">Display Label</Label>
                  <Input
                    id="adLabel"
                    value={editingAd.label || "Sponsored"}
                    onChange={(e) => setEditingAd({ ...editingAd, label: e.target.value })}
                    placeholder="Sponsored, Featured Deal, Advertisement..."
                    className="bg-secondary/50 border-border"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="adFormat">Ad Format / Placement</Label>
                  <select
                    id="adFormat"
                    value={editingAd.format || "leaderboard"}
                    onChange={(e: any) => setEditingAd({ ...editingAd, format: e.target.value })}
                    className="w-full h-10 px-3 rounded-md bg-secondary/50 border border-border text-sm"
                  >
                    <option value="leaderboard">Leaderboard (Homepage Full Width)</option>
                    <option value="banner">Banner (Standard)</option>
                    <option value="rectangle">Rectangle (Card Slot)</option>
                    <option value="sidebar">Sidebar</option>
                  </select>
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="adImage">Image Banner URL (Optional)</Label>
                  <Input
                    id="adImage"
                    value={editingAd.image_url || ""}
                    onChange={(e) => setEditingAd({ ...editingAd, image_url: e.target.value })}
                    placeholder="https://images.unsplash.com/photo-..."
                    className="bg-secondary/50 border-border"
                  />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="adTarget">Outbound Target Link *</Label>
                  <Input
                    id="adTarget"
                    value={editingAd.target_url || ""}
                    onChange={(e) => setEditingAd({ ...editingAd, target_url: e.target.value })}
                    placeholder="https://amazon.co.uk/dp/..."
                    className="bg-secondary/50 border-border font-mono text-xs"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingAd.active ?? true}
                    onChange={(e) => setEditingAd({ ...editingAd, active: e.target.checked })}
                    className="rounded border-border text-primary focus:ring-primary"
                  />
                  Active (Show on Homepage)
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-border/50">
                <Button type="button" variant="outline" size="sm" onClick={() => setIsFormOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={saving} variant="gradient" size="sm">
                  {saving ? "Saving..." : "Save Advertisement Banner"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Advertisements List Table */}
      <Card className="glass border-border/60 shadow-soft">
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search ad banners..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 bg-secondary/50 border-border"
              />
            </div>
            <div className="text-xs text-muted-foreground">
              Total Banners: <span className="font-semibold text-foreground">{filteredAds.length}</span>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {loading ? (
            <div className="space-y-3 py-4">
              {[1, 2].map((i) => (
                <div key={i} className="h-20 bg-muted/50 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : filteredAds.length === 0 ? (
            <div className="text-center py-12 space-y-2 border border-dashed border-border rounded-xl">
              <Megaphone className="w-8 h-8 text-muted-foreground mx-auto" />
              <p className="text-sm font-semibold">No advertisement banners created</p>
              <Button onClick={openNewForm} variant="gradient" size="sm" className="mt-2">
                Create First Ad Banner
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredAds.map((ad) => (
                <div
                  key={ad.id}
                  className="p-4 rounded-xl bg-secondary/30 border border-border/50 hover:bg-secondary/50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-12 rounded-lg border border-border shrink-0 overflow-hidden bg-muted flex items-center justify-center">
                      {ad.image_url ? (
                        <img src={ad.image_url} alt={ad.title} className="w-full h-full object-cover" />
                      ) : (
                        <Megaphone className="w-5 h-5 text-muted-foreground" />
                      )}
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-foreground text-sm">{ad.title}</span>
                        <Badge variant={ad.active ? "default" : "secondary"} className="text-[10px]">
                          {ad.active ? "Active" : "Paused"}
                        </Badge>
                        <Badge variant="outline" className="text-[10px] uppercase">
                          {ad.format}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground font-mono truncate max-w-md">
                        Target: {ad.target_url}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-4 border-t md:border-t-0 pt-3 md:pt-0 border-border/40">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Eye className="w-3.5 h-3.5 text-primary" /> {ad.impressions} Views
                      </span>
                      <span className="flex items-center gap-1">
                        <MousePointerClick className="w-3.5 h-3.5 text-accent" /> {ad.clicks} Clicks
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleToggle(ad.id, ad.active)}
                        className={`h-8 w-8 ${ad.active ? "text-emerald-500" : "text-muted-foreground"}`}
                        title={ad.active ? "Pause Ad" : "Activate Ad"}
                      >
                        <Power className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => openEditForm(ad)}
                        className="h-8 w-8 text-primary"
                        title="Edit Ad"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(ad.id)}
                        className="h-8 w-8 text-destructive"
                        title="Delete Ad"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
