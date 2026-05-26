"use client";

import { motion } from "framer-motion";
import { BriefcaseBusiness, MapPin, MessageCircle, Star, Target, UsersRound } from "lucide-react";
import clsx from "clsx";

const profile = {
  name: "Jordan Patel",
  role: "Technical founder",
  location: "San Francisco",
  goals: "Build AI workflow SaaS with design-led GTM partner",
  skills: ["Full-stack", "AI agents", "Infra"],
  personality: "INTJ"
};

const candidates = [
  { name: "Maya Chen", role: "GTM founder", score: 94, location: "Austin", traits: ["Sales", "Enterprise", "ENFJ"], reason: "Strong GTM complement and similar B2B goals." },
  { name: "Leah Brooks", role: "Product designer", score: 87, location: "Remote", traits: ["UX", "Research", "INFJ"], reason: "Excellent product taste and compatible working style." },
  { name: "Sam Rivera", role: "Ops founder", score: 78, location: "New York", traits: ["Ops", "Finance", "ENTP"], reason: "Operations depth covers execution gaps." }
];

const matches = [
  { name: "Maya Chen", status: "Mutual match", score: 94 },
  { name: "Noah Kim", status: "Waiting on reply", score: 88 },
  { name: "Ari Stone", status: "New message", score: 83 }
];

const messages = [
  { from: "Maya", text: "Loved your agent infra work. Want to compare founder goals this week?", time: "2m" },
  { from: "Ari", text: "Your B2B wedge feels close to what I researched at Mercury.", time: "18m" },
  { from: "Noah", text: "I can share my prototype if you send your deck.", time: "1h" }
];

export default function DashboardPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-14">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-ember">Founder workspace</p>
          <h1 className="mt-2 text-4xl font-black tracking-tight text-ink md:text-5xl">Match dashboard</h1>
          <p className="mt-3 max-w-2xl text-slate-700">Review compatibility-ranked founders, track mutual matches, and continue conversations from real-time chat.</p>
        </div>
        <div className="rounded-3xl bg-ink px-5 py-4 text-white shadow-glow">
          <div className="text-xs font-bold uppercase tracking-widest text-white/60">Profile completeness</div>
          <div className="mt-1 text-3xl font-black">92%</div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="space-y-6">
          <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-sm backdrop-blur">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-ember to-plum text-2xl font-black text-white">JP</div>
              <div>
                <h2 className="text-2xl font-black text-ink">{profile.name}</h2>
                <p className="font-semibold text-slate-600">{profile.role}</p>
              </div>
            </div>
            <div className="mt-6 space-y-3 text-sm text-slate-700">
              <div className="flex gap-3"><MapPin size={18} className="text-plum" />{profile.location}</div>
              <div className="flex gap-3"><Target size={18} className="text-plum" />{profile.goals}</div>
              <div className="flex gap-3"><BriefcaseBusiness size={18} className="text-plum" />{profile.skills.join(", ")}</div>
              <div className="flex gap-3"><Star size={18} className="text-plum" />{profile.personality}</div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-sm backdrop-blur">
            <div className="mb-4 flex items-center gap-2 font-black text-ink"><UsersRound size={20} /> Matches</div>
            <div className="space-y-3">
              {matches.map((match) => (
                <div key={match.name} className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">
                  <div>
                    <div className="font-bold text-ink">{match.name}</div>
                    <div className="text-sm text-slate-500">{match.status}</div>
                  </div>
                  <div className="rounded-full bg-purple-100 px-3 py-1 text-sm font-black text-plum">{match.score}%</div>
                </div>
              ))}
            </div>
          </div>
        </aside>

        <div className="space-y-6">
          <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-sm backdrop-blur">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-ink">Swipe queue</h2>
                <p className="text-sm text-slate-600">Ranked by skill complementarity and personality fit.</p>
              </div>
              <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-bold text-orange-700">3 new</span>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {candidates.map((candidate, index) => (
                <motion.div key={candidate.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }} className="rounded-3xl bg-ink p-4 text-white">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-white/70">Score</span>
                    <span className={clsx("rounded-full px-3 py-1 text-sm font-black", candidate.score > 90 ? "bg-emerald-300 text-emerald-950" : "bg-white/15 text-white")}>{candidate.score}%</span>
                  </div>
                  <div className="mt-16">
                    <h3 className="text-xl font-black">{candidate.name}</h3>
                    <p className="text-sm text-white/70">{candidate.role} · {candidate.location}</p>
                    <p className="mt-3 text-sm leading-6 text-white/80">{candidate.reason}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {candidate.traits.map((trait) => <span key={trait} className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-bold">{trait}</span>)}
                    </div>
                    <div className="mt-5 grid grid-cols-2 gap-2">
                      <button className="rounded-2xl bg-white/10 py-2 text-sm font-bold">Pass</button>
                      <button className="rounded-2xl bg-ember py-2 text-sm font-bold">Like</button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-sm backdrop-blur">
            <div className="mb-4 flex items-center gap-2 font-black text-ink"><MessageCircle size={20} /> Real-time messages</div>
            <div className="space-y-3">
              {messages.map((message) => (
                <div key={`${message.from}-${message.time}`} className="rounded-2xl bg-slate-50 p-4">
                  <div className="flex justify-between text-sm"><span className="font-black text-ink">{message.from}</span><span className="text-slate-400">{message.time}</span></div>
                  <p className="mt-2 text-slate-700">{message.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
