"use client";

import * as React from "react";
import { MessageSquare, Mail, Download, Search, CheckCircle2, Clock, Trash2, Eye, RefreshCw, User, Sparkles } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  getContactMessages,
  toggleContactMessageRead,
  deleteContactMessage,
  getNewsletterSubscribers,
  AdminContactMessage,
  AdminSubscriber,
} from "@/services/admin.service";

export default function AdminMessagesPage() {
  const [loading, setLoading] = React.useState(true);
  const [messages, setMessages] = React.useState<AdminContactMessage[]>([]);
  const [subscribers, setSubscribers] = React.useState<AdminSubscriber[]>([]);
  const [searchMsg, setSearchMsg] = React.useState("");
  const [searchSub, setSearchSub] = React.useState("");
  const [toast, setToast] = React.useState<string | null>(null);
  const [selectedMessage, setSelectedMessage] = React.useState<AdminContactMessage | null>(null);

  const loadData = React.useCallback(async () => {
    setLoading(true);
    const [msgs, subs] = await Promise.all([
      getContactMessages(),
      getNewsletterSubscribers(),
    ]);
    setMessages(msgs);
    setSubscribers(subs);
    setLoading(false);
  }, []);

  React.useEffect(() => {
    loadData();
  }, [loadData]);

  const handleToggleRead = async (msg: AdminContactMessage) => {
    const newRead = !msg.read;
    setMessages((prev) =>
      prev.map((m) => (m.id === msg.id ? { ...m, read: newRead } : m))
    );
    await toggleContactMessageRead(msg.id, newRead);
  };

  const handleDeleteMsg = async (id: string) => {
    if (!confirm("Are you sure you want to delete this message?")) return;
    setMessages((prev) => prev.filter((m) => m.id !== id));
    if (selectedMessage?.id === id) setSelectedMessage(null);
    await deleteContactMessage(id);
    setToast("Contact message deleted.");
    setTimeout(() => setToast(null), 3000);
  };

  const handleExportCSV = () => {
    if (subscribers.length === 0) return;
    const csvContent = "data:text/csv;charset=utf-8,Email,Source,Subscribed Date\n" +
      subscribers.map((s) => `"${s.email}","${s.source}","${s.created_at}"`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `gift_gallery_newsletter_subscribers_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredMessages = messages.filter(
    (m) =>
      m.name.toLowerCase().includes(searchMsg.toLowerCase()) ||
      m.email.toLowerCase().includes(searchMsg.toLowerCase()) ||
      m.subject.toLowerCase().includes(searchMsg.toLowerCase())
  );

  const filteredSubscribers = subscribers.filter((s) =>
    s.email.toLowerCase().includes(searchSub.toLowerCase())
  );

  const unreadCount = messages.filter((m) => !m.read).length;

  return (
    <div className="space-y-6 hero-glow">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-display tracking-tight flex items-center gap-2">
            Messages & Subscriptions
            <Badge variant="outline" className="text-[10px] text-primary border-primary/30">Live Supabase DB</Badge>
          </h1>
          <p className="text-muted-foreground text-sm">
            Review customer contact form inquiries and export newsletter subscribers.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={loadData} disabled={loading} className="text-xs shrink-0">
          <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${loading ? "animate-spin" : ""}`} /> Refresh Data
        </Button>
      </div>

      {toast && (
        <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      <Tabs defaultValue="messages" className="space-y-6">
        <TabsList className="grid w-full sm:w-80 grid-cols-2 bg-secondary/50">
          <TabsTrigger value="messages" className="text-xs font-semibold relative">
            Inquiries Inbox
            {unreadCount > 0 && (
              <span className="ml-1.5 px-1.5 py-0.2 rounded-full bg-primary text-primary-foreground text-[10px] font-bold">
                {unreadCount}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="subscribers" className="text-xs font-semibold">
            Subscribers ({subscribers.length})
          </TabsTrigger>
        </TabsList>

        {/* Tab 1: Contact Messages Inbox */}
        <TabsContent value="messages" className="space-y-4">
          <Card className="glass border-border/60 shadow-soft">
            <CardHeader className="pb-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search messages by name, email, subject..."
                    value={searchMsg}
                    onChange={(e) => setSearchMsg(e.target.value)}
                    className="pl-9 bg-secondary/50 border-border"
                  />
                </div>
                <div className="text-xs text-muted-foreground">
                  Unread: <span className="font-bold text-primary">{unreadCount}</span> • Total: {filteredMessages.length}
                </div>
              </div>
            </CardHeader>

            <CardContent>
              {loading ? (
                <div className="space-y-3 py-4">
                  {[1, 2].map((i) => (
                    <div key={i} className="h-16 bg-muted/50 rounded-xl animate-pulse" />
                  ))}
                </div>
              ) : filteredMessages.length === 0 ? (
                <div className="text-center py-12 space-y-2 border border-dashed border-border rounded-xl">
                  <MessageSquare className="w-8 h-8 text-muted-foreground mx-auto" />
                  <p className="text-sm font-semibold">No contact inquiries found</p>
                  <p className="text-xs text-muted-foreground">Messages submitted on the contact page will appear here.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Messages List */}
                  <div className={selectedMessage ? "lg:col-span-6 space-y-3" : "lg:col-span-12 space-y-3"}>
                    {filteredMessages.map((msg) => (
                      <div
                        key={msg.id}
                        onClick={() => setSelectedMessage(msg)}
                        className={`p-4 rounded-xl border transition-all cursor-pointer ${
                          selectedMessage?.id === msg.id
                            ? "border-primary bg-primary/5 shadow-sm"
                            : msg.read
                            ? "bg-secondary/20 border-border/40 hover:bg-secondary/40"
                            : "bg-secondary/60 border-primary/30 font-medium hover:bg-secondary/80"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-foreground text-sm">{msg.name}</span>
                            {!msg.read && (
                              <Badge className="text-[9px] bg-primary text-primary-foreground font-bold">UNREAD</Badge>
                            )}
                          </div>
                          <span className="text-[11px] text-muted-foreground">
                            {new Date(msg.created_at).toLocaleDateString("en-GB", { month: "short", day: "numeric" })}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-foreground mt-1 line-clamp-1">{msg.subject}</p>
                        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{msg.message}</p>
                      </div>
                    ))}
                  </div>

                  {/* Message Detail Viewer Pane */}
                  {selectedMessage && (
                    <div className="lg:col-span-6">
                      <Card className="glass border-primary/30 bg-card/60 backdrop-blur-xl">
                        <CardHeader className="pb-3 border-b border-border/50">
                          <div className="flex items-center justify-between">
                            <div>
                              <CardTitle className="text-lg font-bold font-display">{selectedMessage.subject}</CardTitle>
                              <CardDescription className="text-xs mt-0.5">
                                From: <span className="font-semibold text-foreground">{selectedMessage.name}</span> ({selectedMessage.email})
                              </CardDescription>
                            </div>
                            <Button variant="ghost" size="sm" onClick={() => setSelectedMessage(null)} className="text-xs">
                              Close
                            </Button>
                          </div>
                        </CardHeader>
                        <CardContent className="pt-4 space-y-4">
                          <div className="p-4 rounded-xl bg-secondary/40 border border-border/50 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap">
                            {selectedMessage.message}
                          </div>

                          <div className="flex items-center justify-between pt-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleToggleRead(selectedMessage)}
                              className="text-xs"
                            >
                              {selectedMessage.read ? "Mark as Unread" : "Mark as Read"}
                            </Button>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleDeleteMsg(selectedMessage.id)}
                              className="text-xs gap-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> Delete
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab 2: Newsletter Subscribers */}
        <TabsContent value="subscribers" className="space-y-4">
          <Card className="glass border-border/60 shadow-soft">
            <CardHeader className="pb-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search subscribers by email..."
                    value={searchSub}
                    onChange={(e) => setSearchSub(e.target.value)}
                    className="pl-9 bg-secondary/50 border-border"
                  />
                </div>
                <Button onClick={handleExportCSV} variant="outline" size="sm" className="text-xs gap-2 shrink-0">
                  <Download className="w-3.5 h-3.5" /> Export Subscribers CSV
                </Button>
              </div>
            </CardHeader>

            <CardContent>
              {loading ? (
                <div className="space-y-3 py-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-14 bg-muted/50 rounded-xl animate-pulse" />
                  ))}
                </div>
              ) : filteredSubscribers.length === 0 ? (
                <div className="text-center py-12 space-y-2 border border-dashed border-border rounded-xl">
                  <Mail className="w-8 h-8 text-muted-foreground mx-auto" />
                  <p className="text-sm font-semibold">No subscribers yet</p>
                  <p className="text-xs text-muted-foreground">Emails entered in the newsletter component will appear here.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredSubscribers.map((sub) => (
                    <div
                      key={sub.id}
                      className="p-3 rounded-xl bg-secondary/30 border border-border/40 flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold">
                          <Mail className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-semibold text-foreground text-sm">{sub.email}</p>
                          <p className="text-muted-foreground text-[11px]">
                            Source: <span className="font-medium text-foreground">{sub.source}</span>
                          </p>
                        </div>
                      </div>
                      <span className="text-muted-foreground text-[11px]">
                        {new Date(sub.created_at).toLocaleDateString("en-GB", { month: "short", day: "numeric", year: "numeric" })}
                      </span>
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
