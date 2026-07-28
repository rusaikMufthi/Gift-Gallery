"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldAlert, ArrowLeft, LogIn, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default function AccessDeniedPage() {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 hero-glow">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full max-w-md text-center"
      >
        <Card className="glass border-destructive/20 shadow-glow backdrop-blur-xl">
          <CardHeader className="space-y-3">
            <div className="mx-auto w-16 h-16 rounded-2xl bg-destructive/10 border border-destructive/20 flex items-center justify-center text-destructive mb-2 shadow-inner">
              <ShieldAlert className="w-8 h-8" />
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-destructive/10 border border-destructive/20 text-destructive text-xs font-bold uppercase tracking-wider mx-auto">
              <Lock className="w-3 h-3" />
              Error 403
            </div>
            <CardTitle className="text-3xl font-bold font-display tracking-tight">
              Access <span className="text-destructive">Restricted</span>
            </CardTitle>
            <CardDescription className="text-muted-foreground text-sm leading-relaxed">
              You do not have administrator permissions to access the requested page. If you believe this is an error, please log in with an authorized Admin account.
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-2 pb-6 space-y-3">
            <Button
              asChild
              className="w-full bg-gradient-to-r from-primary to-accent text-white font-semibold shadow-md hover:opacity-95"
            >
              <Link href="/login?redirectTo=/admin" className="flex items-center justify-center gap-2">
                <LogIn className="w-4 h-4" />
                Sign In with Admin Account
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="w-full border-border text-foreground hover:bg-secondary/60"
            >
              <Link href="/" className="flex items-center justify-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Return to Main Store
              </Link>
            </Button>
          </CardContent>

          <CardFooter className="justify-center border-t border-border/50 pt-4 text-xs text-muted-foreground">
            Gift Gallery Security Gateway • Protected Resource
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
}
