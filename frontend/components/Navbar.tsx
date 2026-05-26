"use client";

import Link from "next/link";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import { Sparkles } from "lucide-react";

export function Navbar() {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
      <Link href="/" className="flex items-center gap-2 text-xl font-black tracking-tight text-ink">
        <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-ink text-white shadow-glow">
          <Sparkles size={18} />
        </span>
        FounderMatch
      </Link>
      <nav className="flex items-center gap-3 text-sm font-semibold">
        <SignedOut>
          <Link href="/sign-in" className="rounded-full px-4 py-2 text-slate-700 hover:bg-white/70">Log in</Link>
          <Link href="/sign-up" className="rounded-full bg-ink px-5 py-2.5 text-white shadow-glow hover:bg-slate-800">Start matching</Link>
        </SignedOut>
        <SignedIn>
          <Link href="/dashboard" className="rounded-full bg-white/80 px-4 py-2 text-slate-800 shadow-sm hover:bg-white">Dashboard</Link>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>
      </nav>
    </header>
  );
}
