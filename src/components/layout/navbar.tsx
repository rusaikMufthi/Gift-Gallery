"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Gift, Heart, Menu, Search, User as UserIcon, LogOut, ShieldCheck, UserPlus, LogIn, Settings } from "lucide-react";
import { mainNav, siteConfig } from "@/constants/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ThemeToggle } from "@/components/theme-toggle";
import { SearchDialog } from "@/components/search/search-dialog";
import { useWishlist } from "@/hooks/use-wishlist";
import { createClient } from "@/lib/supabase/client";
import { logUserSession } from "@/services/user.service";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = React.useState(false);
  const { count, hydrated } = useWishlist();

  const [user, setUser] = React.useState<any>(null);
  const [userRole, setUserRole] = React.useState<string>("USER");

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(async ({ data: { user } }) => {
      setUser(user);
      if (user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", user.id)
          .single();
        if (profile?.role) {
          setUserRole(profile.role);
        }
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        if (event === "SIGNED_IN") {
          // Log session on client side sign-in
          logUserSession(session.user.id);
        }

        const { data: profile } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", session.user.id)
          .single();
        if (profile?.role) {
          setUserRole(profile.role);
        }
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    setUser(null);
    router.push("/");
    router.refresh();
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        scrolled ? "glass border-b border-border/50 shadow-soft backdrop-blur-xl" : "bg-transparent",
      )}
    >
      <div className="container-wide flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent text-white shadow-soft">
            <Gift className="h-5 w-5" />
          </span>
          <span className="text-lg tracking-tight font-display">{siteConfig.name}</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                isActive(item.href)
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
              )}
            >
              {item.title}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <SearchDialog
            trigger={
              <Button
                variant="ghost"
                size="icon"
                aria-label="Search"
                className="rounded-full"
              >
                <Search className="h-5 w-5" />
              </Button>
            }
          />

          <Button
            asChild
            variant="ghost"
            size="icon"
            aria-label="Wishlist"
            className="relative rounded-full"
          >
            <Link href="/wishlist">
              <Heart className="h-5 w-5" />
              {hydrated && count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[10px] font-bold text-white shadow-sm">
                  {count}
                </span>
              )}
            </Link>
          </Button>

          <ThemeToggle />

          {/* User Auth Buttons / User Menu */}
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full ml-1">
                  <Avatar className="h-8 w-8 border border-border">
                    <AvatarImage src={user.user_metadata?.avatar_url} />
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold text-xs">
                      {user.email?.substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 glass">
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.user_metadata?.full_name || "Account"}</p>
                    <p className="text-xs leading-none text-muted-foreground truncate">{user.email}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/account" className="flex items-center gap-2 cursor-pointer font-medium">
                    <Settings className="w-4 h-4" />
                    Account & Preferences
                  </Link>
                </DropdownMenuItem>
                {userRole === "ADMIN" && (
                  <DropdownMenuItem asChild>
                    <Link href="/admin" className="flex items-center gap-2 cursor-pointer font-medium text-primary">
                      <ShieldCheck className="w-4 h-4" />
                      Admin Dashboard
                    </Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem asChild>
                  <Link href="/wishlist" className="flex items-center gap-2 cursor-pointer">
                    <Heart className="w-4 h-4" />
                    My Wishlist
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut} className="text-destructive cursor-pointer flex items-center gap-2">
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden sm:flex items-center gap-2 ml-1">
              <Button asChild variant="ghost" size="sm" className="rounded-full text-xs font-semibold">
                <Link href="/login" className="flex items-center gap-1">
                  <LogIn className="w-3.5 h-3.5" />
                  Log In
                </Link>
              </Button>
              <Button asChild variant="gradient" size="sm" className="rounded-full text-xs font-semibold shadow-sm">
                <Link href="/signup" className="flex items-center gap-1">
                  <UserPlus className="w-3.5 h-3.5" />
                  Sign Up
                </Link>
              </Button>
            </div>
          )}

          <MobileNav isActive={isActive} user={user} handleSignOut={handleSignOut} />
        </div>
      </div>
    </header>
  );
}

function MobileNav({ isActive, user, handleSignOut }: { isActive: (href: string) => boolean; user: any; handleSignOut: () => void }) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Open menu"
          className="rounded-full lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-80 glass">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-primary to-accent text-white">
              <Gift className="h-4 w-4" />
            </span>
            {siteConfig.name}
          </SheetTitle>
        </SheetHeader>

        <div className="mt-4 pb-4 border-b border-border">
          {user ? (
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={user.user_metadata?.avatar_url} />
                  <AvatarFallback className="bg-primary/10 text-primary text-xs">
                    {user.email?.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="truncate">
                  <p className="text-sm font-medium">{user.user_metadata?.full_name || "User"}</p>
                  <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-2">
                <SheetClose asChild>
                  <Button asChild variant="outline" size="sm" className="w-full text-xs">
                    <Link href="/account">Account</Link>
                  </Button>
                </SheetClose>
                <Button variant="ghost" size="sm" onClick={handleSignOut} className="text-destructive text-xs">
                  Sign Out
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <SheetClose asChild>
                <Button asChild variant="outline" size="sm" className="w-full">
                  <Link href="/login">Log In</Link>
                </Button>
              </SheetClose>
              <SheetClose asChild>
                <Button asChild variant="gradient" size="sm" className="w-full">
                  <Link href="/signup">Sign Up</Link>
                </Button>
              </SheetClose>
            </div>
          )}
        </div>

        <nav className="mt-4 flex flex-col gap-1" aria-label="Mobile">
          {mainNav.map((item) => (
            <SheetClose asChild key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "rounded-xl px-4 py-3 text-base font-medium transition-colors",
                  isActive(item.href)
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:bg-secondary",
                )}
              >
                {item.title}
              </Link>
            </SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
