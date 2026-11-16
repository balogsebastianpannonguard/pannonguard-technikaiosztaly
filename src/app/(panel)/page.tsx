import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  CircleAlert,
  CircleCheck,
  Wrench,
  DatabaseZap,
  Lock,
  LogIn,
  MonitorSmartphone,
  PartyPopper,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { Pill } from "@/components/ui";
import { formatStamp, greeting } from "@/lib/dates";
import { MODULES } from "@/lib/modules";
import { loadActivity } from "@/lib/overview";
import { countActiveSessions, requireUser } from "@/lib/session";
import { ensureWorkspace } from "@/lib/workspace";

export const metadata: Metadata = { title: "Áttekintés" };

const today = new Intl.DateTimeFormat("hu-HU", { timeZone: "Europe/Budapest", year: "numeric", month: "long", day: "numeric", weekday: "long" });

export default function OverviewPage({ searchParams }: PageProps<"/">) {
  return (
    <Suspense fallback={<OverviewSkeleton />}>
      <Overview searchParams={searchParams} />
    </Suspense>
  );
}

async function Overview({ searchParams }: Pick<PageProps<"/">, "searchParams">) {
  const [user, params] = await Promise.all([requireUser(), searchParams]);
  const now = new Date();
  const [activity, sessions, workspace] = await Promise.all([
    loadActivity(user.session.userId, now),
    countActiveSessions(user.session.userId),
    ensureWorkspace(user.session.userId),
  ]);

  const cards: { label: string; value: string; note: string; icon: LucideIcon; tone: string; href?: string }[] = [
    {
      label: "Kétlépcsős azonosítás",
      value: user.totpEnabledAt ? "Aktív" : "Hiányzik",
      note: user.totpEnabledAt ? `${formatStamp(user.totpEnabledAt)} óta védett a fiókod` : "Állítsd be a hitelesítőt",
      icon: ShieldCheck,
      tone: user.totpEnabledAt ? "text-volt-bright" : "text-amber-300",
    },
    {
      label: "Aktív munkamenet",
      value: String(sessions),
      note: sessions === 1 ? "csak ez az eszköz" : "eszközön vagy belépve",
      icon: MonitorSmartphone,
      tone: "text-azure",
      href: "/biztonsag",
    },
    {
      label: "Belépések (30 nap)",
      value: String(activity.logins30),
      note: activity.previousLogin ? `Előző: ${formatStamp(activity.previousLogin)}` : "Ez az első belépésed – üdv a csapatban!",
      icon: activity.failures ? CircleAlert : LogIn,
      tone: activity.failures ? "text-amber-300" : "text-white",
      href: "/biztonsag",
    },
    {
      label: "Saját adattér",
      value: "Privát",
      note: `${formatStamp(workspace.createdAt)} óta – csak te látod`,
      icon: DatabaseZap,
      tone: "text-azure",
    },
  ];

  return (
    <div className="space-y-8">
      {params.udv === "1" && (
        <div className="pg-rise flex items-center gap-4 rounded-2xl border border-volt/25 bg-linear-to-r from-volt/15 to-transparent p-5">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-volt/20 text-volt">
            <PartyPopper size={22} aria-hidden />
          </span>
          <div>
            <p className="font-semibold">A fiókod elkészült, a hitelesítő aktív.</p>
            <p className="text-sm text-white/60">Innentől a belépéshez a jelszavad és a telefonod kódja is kell.</p>
          </div>
        </div>
      )}

      <section className="pg-panel pg-rise relative overflow-hidden rounded-[2rem] p-8 sm:p-10">
        <div aria-hidden className="pointer-events-none absolute -top-24 -right-16 size-80 rounded-full bg-ember/25 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-32 left-1/3 size-72 rounded-full bg-volt/20 blur-3xl" />
        <TechRadar />
        <div className="relative">
          <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-volt uppercase">
            <Wrench size={15} aria-hidden /> Technikai osztály · {today.format(now)}
          </p>
          <h1 className="mt-4 font-display text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
            {greeting(now)},
            <br />
            <span className="pg-accent-text">{user.firstName}!</span>
          </h1>
          <p className="mt-4 max-w-xl text-white/65">
            Örülünk, hogy itt vagy. Ez a PannonGuard Technikai osztály felülete: itt lesz átlátható a pályázati anyagok
            összeállítása, ellenőrizhető a készülékek kompatibilitása, és kimutatható a szerelők leterheltsége. Minden
            adatod a saját, elkülönített adatteredben marad; a munkaterületeket most építjük.
          </p>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ label, value, note, icon: Icon, tone, href }, index) => {
          const body = (
            <>
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm text-white/60">{label}</p>
                <Icon size={18} aria-hidden className={tone} />
              </div>
              <p className={`mt-3 font-display text-3xl font-semibold ${tone}`}>{value}</p>
              <p className="mt-1 truncate text-xs text-white/45">{note}</p>
            </>
          );
          const className = "pg-card pg-rise block rounded-2xl bg-linear-to-br from-volt/10 to-transparent p-5";
          const style = { animationDelay: `${0.1 + index * 0.06}s` };
          return href ? (
            <Link key={label} href={href} className={`${className} hover:bg-white/5`} style={style}>
              {body}
            </Link>
          ) : (
            <div key={label} className={className} style={style}>
              {body}
            </div>
          );
        })}
      </div>

      <section>
        <div className="mb-4 flex items-center gap-3">
          <h2 className="font-display text-lg font-semibold">Munkaterületek</h2>
          <Pill tone="muted" icon={Lock}>
            Fejlesztés alatt
          </Pill>
        </div>
        <ol className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {MODULES.map(({ no, title, text, icon: Icon, more }, index) => (
            <li
              key={no}
              className={`pg-card pg-locked-card pg-rise relative overflow-hidden rounded-2xl p-5 ${more ? "border-dashed" : ""}`}
              style={{ animationDelay: `${0.25 + index * 0.06}s` }}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-ember/20 text-azure">
                  <Icon size={19} aria-hidden />
                </span>
                <span className="font-display text-2xl font-semibold text-volt/30">{more ? "+" : no}</span>
              </div>
              <p className="mt-4 font-semibold leading-snug">{title}</p>
              <p className="mt-1 text-sm text-white/50">{text}</p>
              <p className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-volt/80">
                <Lock size={12} aria-hidden /> Fejlesztés alatt
              </p>
            </li>
          ))}
        </ol>
      </section>

      <p className="flex items-center gap-2 text-xs text-white/40">
        <CircleCheck size={14} aria-hidden className="text-volt" /> A fiókod kétlépcsős azonosítással védett; a biztonsági
        részleteket a Biztonság oldalon látod.
      </p>
    </div>
  );
}

/** Díszítő „radar”: forgó pásztázó fény, pulzáló csomópontok és áramköri vezetékek. Tisztán vizuális. */
function TechRadar() {
  const nodes = [
    { x: 150, y: 70, d: "0s" },
    { x: 238, y: 118, d: "0.8s" },
    { x: 92, y: 168, d: "1.6s" },
    { x: 205, y: 205, d: "2.4s" },
  ];
  return (
    <svg
      aria-hidden
      viewBox="0 0 300 300"
      className="pointer-events-none absolute top-1/2 right-4 hidden size-72 -translate-y-1/2 opacity-80 md:block lg:right-10 lg:size-80"
    >
      <defs>
        <linearGradient id="pg-sweep" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2ee6c8" stopOpacity="0" />
          <stop offset="1" stopColor="#2ee6c8" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      {[140, 105, 70, 35].map((r) => (
        <circle key={r} cx="150" cy="150" r={r} fill="none" stroke="#2ee6c8" strokeOpacity={0.14} strokeDasharray={r === 140 ? "2 6" : undefined} />
      ))}
      <path d="M150 10v280M10 150h280" stroke="#2ee6c8" strokeOpacity="0.1" />
      <g className="pg-radar-sweep">
        <path d="M150 150 L290 150 A140 140 0 0 0 250 51 Z" fill="url(#pg-sweep)" />
        <line x1="150" y1="150" x2="290" y2="150" stroke="#a6f7e8" strokeOpacity="0.8" />
      </g>
      <g stroke="#ff7a3d" strokeOpacity="0.55" fill="none" strokeWidth="1.2">
        <path className="pg-trace" d="M150 150 L150 70 L190 70" />
        <path className="pg-trace [animation-delay:-1s]" d="M150 150 L238 150 L238 118" />
        <path className="pg-trace [animation-delay:-2s]" d="M150 150 L92 150 L92 168" />
        <path className="pg-trace [animation-delay:-3s]" d="M150 150 L150 205 L205 205" />
      </g>
      <circle cx="150" cy="150" r="5" fill="#2ee6c8" />
      {nodes.map(({ x, y, d }) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="4" fill="#ff7a3d" />
          <circle cx={x} cy={y} r="4" fill="none" stroke="#ff7a3d" className="pg-node-ping" style={{ animationDelay: d }} />
        </g>
      ))}
    </svg>
  );
}

function OverviewSkeleton() {
  return (
    <div className="space-y-8">
      <div className="pg-skeleton h-64 rounded-[2rem]" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="pg-skeleton h-32 rounded-2xl" />
        ))}
      </div>
      <div className="pg-skeleton h-40 rounded-3xl" />
    </div>
  );
}
