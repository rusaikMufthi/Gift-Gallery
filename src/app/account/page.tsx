"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  User,
  ShieldCheck,
  Clock,
  Monitor,
  Heart,
  Save,
  CheckCircle2,
  AlertCircle,
  KeyRound,
  Sparkles,
  Settings,
  Shield,
  Gift,
  ExternalLink,
  Camera,
  Trash2,
  Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { createClient } from "@/lib/supabase/client";
import {
  getUserProfile,
  updateUserProfile,
  getUserSessionLogs,
  UserProfile,
  SessionLogRecord,
} from "@/services/user.service";
import { useWishlist } from "@/hooks/use-wishlist";
import { products } from "@/data/products";

const availableRecipients = ["For Him", "For Her", "Kids & Babies", "Teens", "Couples", "Pets", "Foodies", "Tech Lovers"];
const availableOccasions = ["Birthday", "Anniversary", "Christmas", "Valentine's Day", "Father's Day", "Mother's Day", "Housewarming", "Weddings"];

export default function AccountPage() {
  const router = useRouter();
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const { ids: wishlistIds } = useWishlist();

  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [user, setUser] = React.useState<any>(null);
  const [profile, setProfile] = React.useState<UserProfile | null>(null);
  const [sessions, setSessions] = React.useState<SessionLogRecord[]>([]);

  // Form states
  const [fullName, setFullName] = React.useState("");
  const [avatarUrl, setAvatarUrl] = React.useState("");
  const [selectedRecipients, setSelectedRecipients] = React.useState<string[]>([]);
  const [selectedOccasions, setSelectedOccasions] = React.useState<string[]>([]);

  const [error, setError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState<string | null>(null);

  React.useEffect(() => {
    async function loadUserData() {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login?redirectTo=/account");
        return;
      }

      setUser(user);

      // Load Profile & Preferences
      const prof = await getUserProfile(user.id);
      if (prof) {
        setProfile(prof);
        setFullName(prof.full_name || "");
        setAvatarUrl(prof.avatar_url || "");
        if (prof.preferences) {
          setSelectedRecipients(prof.preferences.favorite_recipients || []);
          setSelectedOccasions(prof.preferences.favorite_occasions || []);
        }
      }

      // Load Session Logs from Supabase
      const logs = await getUserSessionLogs(user.id);
      setSessions(logs);

      setLoading(false);
    }

    loadUserData();
  }, [router]);

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setError("Image file size must be smaller than 5MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setAvatarUrl(event.target.result as string);
        setSuccess("New profile picture selected! Click 'Save Profile' to apply.");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveAvatar = () => {
    setAvatarUrl("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setSuccess("Profile picture removed. Click 'Save Profile' to apply.");
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setSaving(true);
    setError(null);
    setSuccess(null);

    const updated = await updateUserProfile(user.id, {
      full_name: fullName,
      avatar_url: avatarUrl,
      preferences: {
        favorite_recipients: selectedRecipients,
        favorite_occasions: selectedOccasions,
      },
    });

    if (updated) {
      setSuccess("Profile and gift preferences updated successfully!");
    } else {
      setError("Failed to save changes. Please try again.");
    }
    setSaving(false);
  };

  const toggleRecipient = (recipient: string) => {
    setSelectedRecipients((prev) =>
      prev.includes(recipient) ? prev.filter((r) => r !== recipient) : [...prev, recipient]
    );
  };

  const toggleOccasion = (occasion: string) => {
    setSelectedOccasions((prev) =>
      prev.includes(occasion) ? prev.filter((o) => o !== occasion) : [...prev, occasion]
    );
  };

  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm text-muted-foreground">Loading account details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-10 container-wide max-w-5xl mx-auto space-y-8 hero-glow">
      {/* Profile Header Banner */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="glass border-white/10 shadow-glow backdrop-blur-xl">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row items-center gap-5">
                {/* Interactive Avatar with Edit overlay */}
                <div className="relative group">
                  <Avatar className="w-24 h-24 border-2 border-primary/40 shadow-lg">
                    <AvatarImage src={avatarUrl || user?.user_metadata?.avatar_url} className="object-cover" />
                    <AvatarFallback className="bg-gradient-to-br from-primary/30 to-accent/30 text-primary font-bold text-3xl">
                      {(fullName || user?.email || "U").substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute bottom-0 right-0 p-2 rounded-full bg-primary text-white shadow-md hover:bg-primary/90 transition-all cursor-pointer"
                    title="Change Profile Picture"
                  >
                    <Camera className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-center sm:justify-start gap-2">
                    <h1 className="text-2xl font-bold font-display tracking-tight">
                      {fullName || user?.user_metadata?.full_name || "Gift Gallery Member"}
                    </h1>
                    <Badge variant={profile?.role === "ADMIN" ? "default" : "secondary"} className="text-xs">
                      {profile?.role === "ADMIN" ? "Admin" : "Member"}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{user?.email}</p>
                  <p className="text-xs text-muted-foreground/80 flex items-center justify-center sm:justify-start gap-1 pt-1">
                    <Clock className="w-3.5 h-3.5 text-primary" /> Member since {new Date(user?.created_at || Date.now()).toLocaleDateString("en-GB", { month: "short", year: "numeric" })}
                  </p>
                </div>
              </div>

              {profile?.role === "ADMIN" && (
                <Button asChild variant="gradient" size="sm">
                  <Link href="/admin" className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" /> Admin Dashboard
                  </Link>
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Main Tabs Navigation */}
      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="glass p-1 border border-white/10 w-full sm:w-auto grid grid-cols-3">
          <TabsTrigger value="profile" className="gap-2 text-xs sm:text-sm">
            <Settings className="w-4 h-4" /> Profile & Preferences
          </TabsTrigger>
          <TabsTrigger value="security" className="gap-2 text-xs sm:text-sm">
            <Shield className="w-4 h-4" /> Security & Login Audit
          </TabsTrigger>
          <TabsTrigger value="wishlist" className="gap-2 text-xs sm:text-sm">
            <Heart className="w-4 h-4" /> Saved Wishlist ({wishlistIds.length})
          </TabsTrigger>
        </TabsList>

        {/* Tab 1: Profile & Preferences */}
        <TabsContent value="profile" className="space-y-6">
          <Card className="glass border-white/10 shadow-soft">
            <CardHeader>
              <CardTitle className="text-xl font-bold font-display flex items-center gap-2">
                <User className="w-5 h-5 text-primary" /> Personal Profile Details
              </CardTitle>
              <CardDescription>Upload your profile image and update your display name.</CardDescription>
            </CardHeader>
            <CardContent>
              {error && (
                <div className="p-3 mb-4 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}
              {success && (
                <div className="p-3 mb-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{success}</span>
                </div>
              )}

              <form onSubmit={handleSaveProfile} className="space-y-6">
                {/* Hidden File Input */}
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageFileChange}
                  accept="image/png, image/jpeg, image/webp, image/gif"
                  className="hidden"
                />

                {/* Profile Picture Uploader Controls */}
                <div className="p-4 rounded-xl bg-secondary/30 border border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="w-16 h-16 border border-border">
                      <AvatarImage src={avatarUrl || user?.user_metadata?.avatar_url} />
                      <AvatarFallback className="bg-primary/20 text-primary font-bold">
                        {(fullName || "U").substring(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Profile Picture</p>
                      <p className="text-xs text-muted-foreground">PNG, JPG, WEBP or GIF (Max 5MB)</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => fileInputRef.current?.click()}
                      className="text-xs border-border"
                    >
                      <Upload className="w-3.5 h-3.5 mr-1.5" />
                      Upload New Image
                    </Button>
                    {avatarUrl && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={handleRemoveAvatar}
                        className="text-xs text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="w-3.5 h-3.5 mr-1.5" />
                        Delete Photo
                      </Button>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fullName">Display / Full Name</Label>
                  <Input
                    id="fullName"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="bg-secondary/50 border-border max-w-md"
                  />
                </div>

                {/* Gift Preferences */}
                <div className="space-y-4 pt-4 border-t border-border/50">
                  <div>
                    <h3 className="text-base font-semibold font-display flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-accent" /> Personalized Gift Preferences
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Select your favorite gift categories so our AI algorithm can tailor recommendations for you.
                    </p>
                  </div>

                  {/* Favorite Recipients */}
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold uppercase text-muted-foreground">Preferred Recipients</Label>
                    <div className="flex flex-wrap gap-2">
                      {availableRecipients.map((rec) => {
                        const active = selectedRecipients.includes(rec);
                        return (
                          <button
                            type="button"
                            key={rec}
                            onClick={() => toggleRecipient(rec)}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                              active
                                ? "bg-primary text-white border-primary shadow-sm"
                                : "bg-secondary/40 text-muted-foreground border-border hover:bg-secondary"
                            }`}
                          >
                            {rec}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Favorite Occasions */}
                  <div className="space-y-2 pt-2">
                    <Label className="text-xs font-semibold uppercase text-muted-foreground">Preferred Occasions</Label>
                    <div className="flex flex-wrap gap-2">
                      {availableOccasions.map((occ) => {
                        const active = selectedOccasions.includes(occ);
                        return (
                          <button
                            type="button"
                            key={occ}
                            onClick={() => toggleOccasion(occ)}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                              active
                                ? "bg-accent text-white border-accent shadow-sm"
                                : "bg-secondary/40 text-muted-foreground border-border hover:bg-secondary"
                            }`}
                          >
                            {occ}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={saving}
                  className="bg-gradient-to-r from-primary to-accent text-white font-semibold shadow-md hover:opacity-95"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {saving ? "Saving Changes..." : "Save Profile & Preferences"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab 2: Security & Session Audit Logs */}
        <TabsContent value="security" className="space-y-6">
          <Card className="glass border-white/10 shadow-soft">
            <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <CardTitle className="text-xl font-bold font-display flex items-center gap-2">
                  <Shield className="w-5 h-5 text-emerald-500" /> Security & Login Audit History
                </CardTitle>
                <CardDescription>
                  Real-time login session attempts recorded directly in your Supabase database.
                </CardDescription>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link href="/forgot-password" className="flex items-center gap-1.5 text-xs">
                  <KeyRound className="w-3.5 h-3.5" /> Password Reset
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              {sessions.length === 0 ? (
                <div className="text-center py-10 space-y-2 border border-dashed border-border rounded-xl">
                  <Monitor className="w-8 h-8 text-muted-foreground mx-auto" />
                  <p className="text-sm font-semibold">No login sessions recorded yet</p>
                  <p className="text-xs text-muted-foreground">
                    Logins via email or OAuth will record browser, device, and timestamp metadata here.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-border text-xs uppercase text-muted-foreground bg-secondary/30">
                        <th className="p-3 font-semibold">Logged In At</th>
                        <th className="p-3 font-semibold">Device Type</th>
                        <th className="p-3 font-semibold">Browser</th>
                        <th className="p-3 font-semibold">Operating System</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/40">
                      {sessions.map((session) => (
                        <tr key={session.id} className="hover:bg-secondary/20 transition-colors text-xs">
                          <td className="p-3 font-medium flex items-center gap-2">
                            <Clock className="w-3.5 h-3.5 text-primary shrink-0" />
                            {new Date(session.logged_in_at).toLocaleString("en-GB", {
                              dateStyle: "medium",
                              timeStyle: "short",
                            })}
                          </td>
                          <td className="p-3 font-semibold capitalize text-foreground">
                            {session.device_type || "Desktop"}
                          </td>
                          <td className="p-3 text-muted-foreground">{session.browser || "Browser"}</td>
                          <td className="p-3 text-muted-foreground">{session.os || "OS"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab 3: Saved Wishlist */}
        <TabsContent value="wishlist" className="space-y-6">
          <Card className="glass border-white/10 shadow-soft">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-xl font-bold font-display flex items-center gap-2">
                  <Heart className="w-5 h-5 text-accent" /> Saved Wishlist
                </CardTitle>
                <CardDescription>Items you have saved for later.</CardDescription>
              </div>
              <Button asChild variant="ghost" size="sm">
                <Link href="/wishlist" className="text-xs">Manage Full Wishlist <ExternalLink className="w-3 h-3 ml-1" /></Link>
              </Button>
            </CardHeader>
            <CardContent>
              {savedProducts.length === 0 ? (
                <div className="text-center py-10 space-y-3 border border-dashed border-border rounded-xl">
                  <Gift className="w-8 h-8 text-muted-foreground mx-auto" />
                  <p className="text-sm font-semibold">Your wishlist is currently empty</p>
                  <Button asChild variant="gradient" size="sm">
                    <Link href="/products">Browse Gift Catalog</Link>
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {savedProducts.map((product) => (
                    <div key={product.id} className="p-3 rounded-xl bg-secondary/30 border border-border/40 flex items-center gap-3">
                      <div className="relative w-12 h-12 rounded-lg overflow-hidden border border-border shrink-0 bg-muted">
                        <img src={product.images[0]} alt={product.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="truncate flex-1">
                        <p className="text-xs font-semibold truncate">{product.title}</p>
                        <p className="text-xs font-bold text-primary">£{product.price.toFixed(2)}</p>
                      </div>
                      <Button asChild variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                        <Link href={`/products/${product.slug}`} target="_blank">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
