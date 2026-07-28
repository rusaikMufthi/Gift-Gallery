"use client";

import * as React from "react";
import { Users, ShieldCheck, Monitor, Clock, User, Search, RefreshCw, CheckCircle2, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getAllUsersWithSessions, updateUserRole, AdminUserRecord } from "@/services/admin.service";

export default function AdminUsersPage() {
  const [search, setSearch] = React.useState("");
  const [loading, setLoading] = React.useState(true);
  const [users, setUsers] = React.useState<AdminUserRecord[]>([]);
  const [updatingId, setUpdatingId] = React.useState<string | null>(null);
  const [toast, setToast] = React.useState<string | null>(null);

  const loadUserAccounts = React.useCallback(async () => {
    setLoading(true);
    const data = await getAllUsersWithSessions();
    setUsers(data);
    setLoading(false);
  }, []);

  React.useEffect(() => {
    loadUserAccounts();
  }, [loadUserAccounts]);

  const handleRoleChange = async (userId: string, newRole: "USER" | "EDITOR" | "ADMIN") => {
    setUpdatingId(userId);
    const success = await updateUserRole(userId, newRole);
    if (success) {
      setUsers((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, role: newRole } : u))
      );
      setToast(`User role updated to ${newRole}`);
      setTimeout(() => setToast(null), 3000);
    }
    setUpdatingId(null);
  };

  const filteredUsers = users.filter(
    (u) =>
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      (u.full_name && u.full_name.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6 hero-glow">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-display tracking-tight flex items-center gap-2">
            User Sessions & Security Audit
            <Badge variant="outline" className="text-[10px] text-primary border-primary/30">Live Supabase DB</Badge>
          </h1>
          <p className="text-muted-foreground text-sm">
            Inspect real customer profiles, role assignments, and login session device logs from PostgreSQL.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={loadUserAccounts} disabled={loading} className="text-xs shrink-0">
          <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${loading ? "animate-spin" : ""}`} />
          Refresh Accounts
        </Button>
      </div>

      {toast && (
        <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      <Card className="glass border-border/60 shadow-soft">
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 bg-secondary/50 border-border"
              />
            </div>
            <div className="text-xs text-muted-foreground">
              Total Accounts: <span className="font-semibold text-foreground">{filteredUsers.length}</span>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {loading ? (
            <div className="space-y-3 py-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-20 bg-muted/50 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="text-center py-12 space-y-2 border border-dashed border-border rounded-xl">
              <Users className="w-8 h-8 text-muted-foreground mx-auto" />
              <p className="text-sm font-semibold">No registered users found</p>
              <p className="text-xs text-muted-foreground">Signups via email or OAuth will appear here in real time.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredUsers.map((user) => (
                <div
                  key={user.id}
                  className="p-4 rounded-xl bg-secondary/30 border border-border/50 hover:bg-secondary/50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <Avatar className="w-10 h-10 border border-border shrink-0">
                      <AvatarImage src={user.avatar_url || undefined} />
                      <AvatarFallback className="bg-primary/10 text-primary font-bold text-xs">
                        {user.email.substring(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-foreground text-base">{user.full_name}</span>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button className="cursor-pointer" disabled={updatingId === user.id}>
                              <Badge
                                variant={user.role === "ADMIN" ? "default" : "secondary"}
                                className="text-[10px] hover:opacity-80 transition-opacity"
                              >
                                {updatingId === user.id ? "Updating..." : user.role}
                              </Badge>
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="start" className="w-36 glass">
                            <DropdownMenuItem onClick={() => handleRoleChange(user.id, "USER")}>
                              Set as USER
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleRoleChange(user.id, "EDITOR")}>
                              Set as EDITOR
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleRoleChange(user.id, "ADMIN")} className="text-primary font-semibold">
                              Set as ADMIN
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                      <p className="text-[11px] text-muted-foreground/80 mt-1">Joined: {user.created_at}</p>
                    </div>
                  </div>

                  {/* Real Session Audit Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-background/60 p-3 rounded-lg border border-border/40 min-w-[280px]">
                    <div className="space-y-0.5">
                      <p className="text-muted-foreground flex items-center gap-1 font-medium text-[11px]">
                        <Clock className="w-3.5 h-3.5 text-primary" /> Last Login Session
                      </p>
                      <p className="font-semibold text-foreground">{user.last_login}</p>
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-muted-foreground flex items-center gap-1 font-medium text-[11px]">
                        <Monitor className="w-3.5 h-3.5 text-accent" /> Device & Browser
                      </p>
                      <p className="font-semibold text-foreground truncate">{user.device}</p>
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
