import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { logUserSession } from "@/services/user.service";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const redirectTo = searchParams.get("redirectTo") || "/";

  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error && data.user) {
      // Extract user agent & IP from request headers on server
      const userAgent = request.headers.get("user-agent") || "";
      const forwardIp = request.headers.get("x-forwarded-for")?.split(",")[0] || "";

      let deviceType = "desktop";
      if (/mobile/i.test(userAgent)) deviceType = "mobile";
      else if (/tablet|ipad/i.test(userAgent)) deviceType = "tablet";

      const browser = userAgent.includes("Chrome")
        ? "Chrome"
        : userAgent.includes("Safari")
        ? "Safari"
        : userAgent.includes("Firefox")
        ? "Firefox"
        : "Browser";

      const os = userAgent.includes("Windows")
        ? "Windows"
        : userAgent.includes("Mac")
        ? "macOS"
        : userAgent.includes("Android")
        ? "Android"
        : userAgent.includes("iPhone") || userAgent.includes("iPad")
        ? "iOS"
        : "OS";

      // Pass the server-authenticated Supabase client instance!
      await logUserSession(
        data.user.id,
        {
          user_agent: userAgent,
          ip_address: forwardIp,
          device_type: deviceType,
          browser,
          os,
        },
        supabase
      );

      return NextResponse.redirect(`${origin}${redirectTo}`);
    }
  }

  // Return user to login if code exchange fails
  return NextResponse.redirect(`${origin}/login?error=OAuth+authentication+failed`);
}
