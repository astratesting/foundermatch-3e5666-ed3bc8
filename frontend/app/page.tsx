import { ArrowRight, BrainCircuit, MessageCircle, ShieldCheck, UsersRound } from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";

const features = [
  { icon: BrainCircuit, title: "Compatibility scoring", copy: "Score founders on skill gaps, goals, location, and personality fit before wasting coffee chats." },
  { icon: UsersRound, title: "Swipe-based discovery", copy: "Review focused founder cards, pass quickly, and save high-fit partners for deeper chats." },
  { icon: MessageCircle, title: "Real-time chat", copy: "Matched founders move straight into fast conversations with message history in one dashboard." },
  { icon: ShieldCheck, title: "Verified workflow", copy: "Clerk auth protects dashboard routes while Supabase stores profiles, matches, and messages." }
];

const sampleMatches = [
  { name: "Maya", role: "GTM founder", score: 94, skills: "Sales, community, fundraising" },
  { name: "Noah", role: "Product engineer", score: 88, skills: "AI, APIs, rapid prototyping" },
  { name: "Ari", role: "Design operator", score: 83, skills: "UX, research, brand" }
];

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-20">
        <div>
          <div className="mb-5 inline-flex rounded-full border border-orange-200 bg-white/80 px-4 py-2 text-sm font-bold text-ember shadow-sm">Built for first-time and repeat founders</div>
          <h1 className="max-w-3xl text-5xl font-black tracking-tight text-ink md:text-7xl">Find a co-founder who fills your gaps.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">FounderMatch turns messy networking into a focused matching workflow: sign up, build a founder profile, swipe through complementary builders, and chat once interest is mutual.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/sign-up" className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 font-bold text-white shadow-glow hover:bg-slate-800">Create founder profile <ArrowRight size={18} /></Link>
            <Link href="/dashboard" className="inline-flex items-center justify-center rounded-full bg-white/80 px-6 py-3 font-bold text-slate-800 shadow-sm hover:bg-white">View demo dashboard</Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {sampleMatches.map((match) => (
              <div key={match.name} className="rounded-3xl border border-white/70 bg-white/70 p-4 shadow-sm backdrop-blur">
                <div className="text-3xl font-black text-plum">{match.score}%</div>
                <div className="mt-2 font-bold text-ink">{match.name}</div>
                <div className="text-sm text-slate-600">{match.role}</div>
                <div className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-500">{match.skills}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="card-grid rounded-[2rem] border border-white/80 bg-white/50 p-4 shadow-glow backdrop-blur">
          <div className="rounded-[1.5rem] bg-ink p-5 text-white shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-widest">Live match</span>
              <span className="text-emerald-300">94%</span>
            </div>
            <div className="mt-8 rounded-3xl bg-white p-5 text-ink">
              <div className="h-56 rounded-2xl bg-gradient-to-br from-orange-300 via-purple-300 to-teal-300" />
              <h2 className="mt-5 text-2xl font-black">Maya Chen</h2>
              <p className="text-slate-600">GTM founder in Austin. Looking for technical co-founder for B2B climate workflow startup.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {['Sales', 'Enterprise', 'ENFJ', 'Seed-ready'].map((tag) => <span key={tag} className="rounded-full bg-orange-50 px-3 py-1 text-sm font-bold text-orange-700">{tag}</span>)}
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button className="rounded-2xl bg-white/10 py-3 font-bold">Pass</button>
              <button className="rounded-2xl bg-ember py-3 font-bold">Match</button>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-4 px-6 pb-16 md:grid-cols-4">
        {features.map((feature) => (
          <div key={feature.title} className="rounded-3xl border border-white/70 bg-white/75 p-5 shadow-sm backdrop-blur">
            <feature.icon className="text-plum" />
            <h3 className="mt-4 font-black text-ink">{feature.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{feature.copy}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
