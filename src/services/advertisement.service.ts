import { createClient } from "@/lib/supabase/client";

export interface AdvertisementRecord {
  id: string;
  title: string;
  label: string;
  format: "leaderboard" | "banner" | "rectangle" | "sidebar" | "in-content";
  image_url: string | null;
  target_url: string;
  active: boolean;
  impressions: number;
  clicks: number;
  created_at?: string;
  updated_at?: string;
}

const defaultBanners: AdvertisementRecord[] = [
  {
    id: "ad_1",
    title: "Summer Gift Extravaganza - Up to 40% Off",
    label: "Featured Deal",
    format: "leaderboard",
    image_url: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?q=80&w=1200&auto=format&fit=crop",
    target_url: "https://amazon.co.uk",
    active: true,
    impressions: 2450,
    clicks: 184,
    created_at: "2026-06-01",
  },
  {
    id: "ad_2",
    title: "Handcrafted Artisanal Leather Goods",
    label: "Sponsored",
    format: "banner",
    image_url: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1200&auto=format&fit=crop",
    target_url: "https://notonthehighstreet.com",
    active: true,
    impressions: 1120,
    clicks: 92,
    created_at: "2026-06-15",
  },
];

const LOCAL_STORAGE_KEY = "gift_gallery_advertisements";

function getLocalBanners(): AdvertisementRecord[] {
  if (typeof window === "undefined") return defaultBanners;
  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    // Ignore parse error
  }
  return defaultBanners;
}

function saveLocalBanners(banners: AdvertisementRecord[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(banners));
  } catch (e) {
    // Ignore storage error
  }
}

/**
 * Fetch all advertisements for Admin Management.
 */
export async function getAllAdvertisements(): Promise<AdvertisementRecord[]> {
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("advertisements")
      .select("*")
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) {
      return getLocalBanners();
    }

    return data as AdvertisementRecord[];
  } catch (err) {
    return getLocalBanners();
  }
}

/**
 * Fetch active advertisements for homepage rendering.
 */
export async function getActiveAdvertisement(
  format: "leaderboard" | "banner" | "rectangle" | "sidebar" | "in-content" = "leaderboard"
): Promise<AdvertisementRecord | null> {
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("advertisements")
      .select("*")
      .eq("active", true)
      .eq("format", format)
      .limit(1)
      .maybeSingle();

    if (data && !error) return data as AdvertisementRecord;
  } catch (err) {
    // Fallback to local storage
  }

  const localList = getLocalBanners();
  const fallback = localList.find((b) => b.format === format && b.active);
  return fallback || null;
}

/**
 * Create or Update an advertisement record in Supabase & LocalStorage.
 */
export async function saveAdvertisement(
  ad: Partial<AdvertisementRecord> & { title: string; target_url: string }
): Promise<boolean> {
  let list = getLocalBanners();

  if (ad.id) {
    list = list.map((b) => (b.id === ad.id ? { ...b, ...ad } as AdvertisementRecord : b));
  } else {
    const newAd: AdvertisementRecord = {
      id: `ad_${Date.now()}`,
      title: ad.title,
      label: ad.label || "Sponsored",
      format: ad.format || "leaderboard",
      image_url: ad.image_url || null,
      target_url: ad.target_url,
      active: ad.active ?? true,
      impressions: 0,
      clicks: 0,
      created_at: new Date().toISOString(),
    };
    list.unshift(newAd);
  }
  saveLocalBanners(list);

  try {
    const supabase = createClient();
    if (ad.id && !ad.id.startsWith("ad_")) {
      await supabase
        .from("advertisements")
        .update({
          title: ad.title,
          label: ad.label || "Sponsored",
          format: ad.format || "leaderboard",
          image_url: ad.image_url || null,
          target_url: ad.target_url,
          active: ad.active ?? true,
          updated_at: new Date().toISOString(),
        })
        .eq("id", ad.id);
    } else {
      await supabase.from("advertisements").insert({
        title: ad.title,
        label: ad.label || "Sponsored",
        format: ad.format || "leaderboard",
        image_url: ad.image_url || null,
        target_url: ad.target_url,
        active: ad.active ?? true,
      });
    }
  } catch (err) {
    // Handled locally
  }

  return true;
}

/**
 * Toggle ad active status (Active <-> Paused) across all tabs.
 */
export async function toggleAdvertisementStatus(id: string, active: boolean): Promise<boolean> {
  const list = getLocalBanners().map((b) => (b.id === id ? { ...b, active } : b));
  saveLocalBanners(list);

  try {
    const supabase = createClient();
    if (!id.startsWith("ad_")) {
      await supabase
        .from("advertisements")
        .update({ active, updated_at: new Date().toISOString() })
        .eq("id", id);
    }
  } catch (err) {
    // Handled locally
  }

  return true;
}

/**
 * Delete an advertisement.
 */
export async function deleteAdvertisement(id: string): Promise<boolean> {
  const list = getLocalBanners().filter((b) => b.id !== id);
  saveLocalBanners(list);

  try {
    const supabase = createClient();
    if (!id.startsWith("ad_")) {
      await supabase.from("advertisements").delete().eq("id", id);
    }
  } catch (err) {
    // Handled locally
  }

  return true;
}
