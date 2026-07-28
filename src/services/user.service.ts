import { createClient } from "@/lib/supabase/client";

export interface UserProfile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  role: "USER" | "EDITOR" | "ADMIN";
  preferences?: {
    favorite_recipients?: string[];
    favorite_occasions?: string[];
    budget_range?: { min: number; max: number };
  };
  created_at?: string;
  updated_at?: string;
}

export interface SessionLogRecord {
  id: string;
  user_id: string;
  logged_in_at: string;
  ip_address: string | null;
  user_agent: string | null;
  device_type: string | null;
  browser: string | null;
  os: string | null;
}

export interface SessionLogPayload {
  ip_address?: string;
  location_country?: string;
  location_city?: string;
  user_agent?: string;
  device_type?: string;
  browser?: string;
  os?: string;
}

/**
 * Fetch a user's profile from Supabase profiles table.
 */
export async function getUserProfile(userId: string): Promise<UserProfile | null> {
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();

    if (error) throw error;
    return data as UserProfile;
  } catch (err) {
    console.error("Failed to fetch user profile:", err);
    return null;
  }
}

/**
 * Update user profile details and gift preferences in Supabase.
 */
export async function updateUserProfile(
  userId: string,
  payload: {
    full_name?: string;
    avatar_url?: string;
    preferences?: UserProfile["preferences"];
  }
): Promise<boolean> {
  try {
    const supabase = createClient();
    const { error } = await supabase
      .from("profiles")
      .update({
        ...payload,
        updated_at: new Date().toISOString(),
      })
      .eq("id", userId);

    if (error) throw error;
    return true;
  } catch (err) {
    console.error("Failed to update user profile:", err);
    return false;
  }
}

/**
 * Fetch session audit logs for a given user ordered by logged_in_at DESC.
 */
export async function getUserSessionLogs(userId: string): Promise<SessionLogRecord[]> {
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("user_sessions_log")
      .select("*")
      .eq("user_id", userId)
      .order("logged_in_at", { ascending: false })
      .limit(20);

    if (error) throw error;
    return (data || []) as SessionLogRecord[];
  } catch (err) {
    console.error("Failed to fetch user session logs:", err);
    return [];
  }
}

/**
 * Log session details (IP, Device, Browser, OS, Timestamp) on login.
 * Accepts an optional server/client Supabase instance to maintain authentication state.
 */
export async function logUserSession(
  userId: string,
  payload: SessionLogPayload = {},
  supabaseInstance?: any
) {
  try {
    const supabase = supabaseInstance || createClient();
    
    // Parse user agent on client if not provided
    const userAgent = payload.user_agent || (typeof window !== "undefined" ? navigator.userAgent : "");
    let deviceType = payload.device_type || "desktop";
    if (typeof window !== "undefined") {
      if (/mobile/i.test(userAgent)) deviceType = "mobile";
      else if (/tablet|ipad/i.test(userAgent)) deviceType = "tablet";
    }

    const browser = payload.browser || (userAgent.includes("Chrome") ? "Chrome" : userAgent.includes("Safari") ? "Safari" : userAgent.includes("Firefox") ? "Firefox" : "Browser");
    const os = payload.os || (userAgent.includes("Windows") ? "Windows" : userAgent.includes("Mac") ? "macOS" : userAgent.includes("Android") ? "Android" : userAgent.includes("iPhone") || userAgent.includes("iPad") ? "iOS" : "OS");

    const { error } = await supabase.from("user_sessions_log").insert({
      user_id: userId,
      logged_in_at: new Date().toISOString(),
      ip_address: payload.ip_address || null,
      user_agent: userAgent || null,
      device_type: deviceType,
      browser,
      os,
    });

    if (error) {
      console.error("Supabase error inserting user_sessions_log:", error);
    }
  } catch (err) {
    console.error("Failed to record session log:", err);
  }
}

/**
 * Sync guest local wishlist items into Supabase user wishlist upon login.
 */
export async function syncGuestWishlistToDatabase(userId: string, productIds: string[]) {
  if (!productIds || productIds.length === 0) return;

  try {
    const supabase = createClient();

    // 1. Get or create user wishlist
    let { data: wishlist } = await supabase
      .from("wishlists")
      .select("id")
      .eq("user_id", userId)
      .maybeSingle();

    if (!wishlist) {
      const { data: newWishlist } = await supabase
        .from("wishlists")
        .insert({ user_id: userId })
        .select("id")
        .single();
      wishlist = newWishlist;
    }

    if (wishlist?.id) {
      // 2. Insert items
      const itemsToInsert = productIds.map((pid) => ({
        wishlist_id: wishlist.id,
        product_id: pid,
      }));

      await supabase.from("wishlist_items").upsert(itemsToInsert, {
        onConflict: "wishlist_id,product_id",
        ignoreDuplicates: true,
      });
    }
  } catch (err) {
    console.error("Failed to sync guest wishlist:", err);
  }
}
