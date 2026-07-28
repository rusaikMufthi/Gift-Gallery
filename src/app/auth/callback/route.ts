import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { logUserSession } from "@/services/user.service";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const redirectTo = searchParams.get("redirectTo") || "/";

  // Host origin fallback for Vercel production deployments
  const host = request.headers.get("host");
  const protocol = request.headers.get("x-forwarded-proto") || "https";
  const baseUrl = host ? `${protocol}://${host}` : origin;

  if (code) {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase.auth.exchangeCodeForSession(code);

      if (error) {
        console.error("Supabase OAuth Code Exchange Error:", error.message);
        return NextResponse.redirect(`${baseUrl}/login?error=${encodeURIComponent(error.message)}`);
      }

      if (data.user) {
        try {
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
        } catch (logErr) {
          // Log session errors silently so authentication flow never crashes
          console.error("Non-critical user session audit logging failed:", logErr);
        }

        return NextResponse.redirect(`${baseUrl}${redirectTo}`);
      }
    } catch (err: any) {
      console.error("OAuth Callback Execution Error:", err);
      return NextResponse.redirect(`${baseUrl}/login?error=OAuth+authentication+failed`);
    }
  }

  return NextResponse.redirect(`${baseUrl}/login?error=Invalid+OAuth+callback`);
}
