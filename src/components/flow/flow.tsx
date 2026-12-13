"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

/* ---------- Typewriter TTS prompt ---------- */
export function Typewriter({ text }: { text: string }) {
  const [shown, setShown] = useState("");
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(text);
      return;
    }
    let started = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          started = true;
          let i = 0;
          const tick = () => {
            i += 2;
            setShown(text.slice(0, i));
            if (i < text.length) setTimeout(tick, 14);
          };
          tick();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [text]);
  return (
    <p ref={ref} className="italic text-amber-600 dark:text-amber-300">
      {shown}
      <span className="animate-pulse">▍</span>
    </p>
  );
}

export function PromptLabel() {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-amber-600 dark:text-amber-400">
      🔊 Prompt / TTS
    </p>
  );
}

/* ---------- Flow node card ---------- */
export function FlowNode({
  id,
  node,
  icon,
  iconClass = "bg-blue-600",
  type,
  nodeId,
  children,
  className,
}: {
  id?: string;
  node: string;
  icon: string;
  iconClass?: string;
  type: string;
  nodeId?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setActive(true);
            window.dispatchEvent(
              new CustomEvent("flow-node", { detail: node })
            );
          }
        });
      },
      { threshold: 0.2, rootMargin: "-10% 0px -40% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [node]);
  return (
    <BlurFade inView yOffset={10}>
      <section
        ref={ref}
        id={id}
        data-node={node}
        className={cn(
          "relative scroll-mt-24 rounded-2xl border bg-card text-card-foreground shadow-sm transition-all duration-500",
          active
            ? "border-blue-500/70 shadow-[0_0_0_1px_rgba(59,130,246,0.5),0_18px_40px_-18px_rgba(0,0,0,0.45)]"
            : "opacity-90",
          className
        )}
      >
        <header className="flex flex-wrap items-center gap-2.5 border-b px-4 py-2.5 text-xs text-muted-foreground">
          <span
            className={cn(
              "flex size-[22px] items-center justify-center rounded-md text-[11px] font-bold text-white",
              iconClass
            )}
            aria-hidden
          >
            {icon}
          </span>
          <span className="font-medium tracking-wide">{type}</span>
          {nodeId && (
            <span className="ml-auto font-mono text-[11px]">{nodeId}</span>
          )}
        </header>
        <div className="px-5 py-5">{children}</div>
        <div
          className="absolute -bottom-[7px] left-1/2 z-10 size-3.5 -translate-x-1/2 rounded-full border-[3px] border-blue-500 bg-background"
          aria-hidden
        />
      </section>
    </BlurFade>
  );
}

/* ---------- Connector between nodes ---------- */
export function Connector({ label }: { label?: string }) {
  return (
    <div className="relative mx-auto h-14 w-[3px]" aria-hidden>
      <div className="h-full w-full bg-[repeating-linear-gradient(to_bottom,var(--border)_0_6px,transparent_6px_12px)]" />
      <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 border-[7px] border-transparent border-t-[9px] border-t-muted-foreground/60" />
      {label && (
        <span className="absolute left-3 top-4 whitespace-nowrap rounded-full border bg-background px-2 py-0.5 text-[11px] text-muted-foreground">
          {label}
        </span>
      )}
    </div>
  );
}

/* ---------- Section heading ---------- */
export function SectionHead({
  id,
  tag,
  title,
  prompt,
  amber,
}: {
  id: string;
  tag: string;
  title: string;
  prompt?: string;
  amber?: boolean;
}) {
  return (
    <div id={id} className="scroll-mt-24">
      <BlurFade inView>
        <span
          className={cn(
            "inline-block rounded-full border px-3 py-1 text-xs font-medium",
            amber
              ? "border-amber-500/60 text-amber-600 dark:text-amber-400"
              : "border-blue-500/60 text-blue-600 dark:text-blue-400"
          )}
        >
          {tag}
        </span>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight">{title}</h2>
        {prompt && (
          <p className="mt-2 italic text-amber-600 dark:text-amber-300">
            {prompt}
          </p>
        )}
      </BlurFade>
    </div>
  );
}

/* ---------- Main menu + DTMF keypad ---------- */
const ROUTES: Record<string, { target: string; label: string }> = {
  "1": { target: "experience", label: "Experience" },
  "2": { target: "royalz", label: "Royal Z Tech subflow" },
  "3": { target: "skills", label: "Skills & Competencies" },
  "4": { target: "certifications", label: "Certifications" },
  "5": { target: "education", label: "Education & Training" },
  "6": { target: "contact", label: "Thahmid (agent)" },
  "0": { target: "menu", label: "Main Menu" },
};

export function routeTo(key: string, setNote: (s: string) => void) {
  const route = ROUTES[key];
  if (!route) {
    setNote(
      `☎ Input “${key}” not recognized. The flow defaults to: keep scrolling.`
    );
    return;
  }
  setNote(`☎ DTMF received: ${key} → Transferring to ${route.label}…`);
  document
    .getElementById(route.target)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function MainMenu() {
  const [note, setNote] = useState(
    "Keys 7, 8, 9, * and # aren't mapped in this flow. Try 1–6 — or just keep scrolling, the flow routes you anyway."
  );
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (document.activeElement?.tagName || "") as string;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (/^[0-9*#]$/.test(e.key)) routeTo(e.key, setNote);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  const options: [string, string, string][] = [
    ["1", "Experience", "→ Transfer to Flow"],
    ["2", "Royal Z Tech — Subflow", "→ Reusable Flow"],
    ["3", "Skills & Competencies", "→ Data Action"],
    ["4", "Certifications", "→ Verify Caller"],
    ["5", "Education & Training", "→ Data Action"],
    ["6", "Speak to Thahmid", "→ Transfer to Agent"],
    ["0", "Repeat this menu", "→ Jump To Menu"],
  ];
  const keys: [string, string][] = [
    ["1", ""], ["2", "ABC"], ["3", "DEF"],
    ["4", "GHI"], ["5", "JKL"], ["6", "MNO"],
    ["7", "PQRS"], ["8", "TUV"], ["9", "WXYZ"],
    ["*", ""], ["0", ""], ["#", ""],
  ];
  return (
    <div>
      <nav className="mt-4 grid gap-2" aria-label="Resume menu">
        {options.map(([key, label, arrow]) => (
          <button
            key={key}
            onClick={() => routeTo(key, setNote)}
            className="group flex items-center gap-3 rounded-xl border bg-background/60 px-4 py-3 text-left text-[15px] font-medium transition hover:translate-x-1 hover:border-violet-500/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
          >
            <span className="flex size-[30px] shrink-0 items-center justify-center rounded-lg bg-violet-600 font-bold text-white">
              {key}
            </span>
            {label}
            <span className="ml-auto hidden text-xs text-muted-foreground sm:block">
              {arrow}
            </span>
          </button>
        ))}
      </nav>
      <div className="mx-auto mt-6 grid w-fit grid-cols-3 gap-2" aria-label="DTMF keypad">
        {keys.map(([key, sub]) => (
          <button
            key={key}
            onClick={() => routeTo(key, setNote)}
            className="flex size-16 flex-col items-center justify-center rounded-full border bg-background/60 text-lg font-bold transition hover:border-violet-500/70 hover:bg-violet-500/10 active:scale-95"
          >
            {key}
            {sub && (
              <span className="text-[8px] font-normal tracking-[0.2em] text-muted-foreground">
                {sub}
              </span>
            )}
          </button>
        ))}
      </div>
      <p className="mt-3 min-h-5 text-center text-sm text-muted-foreground" aria-live="polite">
        {note}
      </p>
    </div>
  );
}

/* ---------- Live call HUD ---------- */
export function CallHud() {
  const [node, setNode] = useState("Entry — Welcome Prompt");
  const [seconds, setSeconds] = useState(0);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    const onNode = (e: Event) =>
      setNode((e as CustomEvent<string>).detail);
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    window.addEventListener("flow-node", onNode);
    document.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      clearInterval(t);
      window.removeEventListener("flow-node", onNode);
      document.removeEventListener("scroll", onScroll);
    };
  }, []);
  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");
  return (
    <aside
      className="fixed bottom-24 right-3 z-40 w-[230px] rounded-xl border bg-card/95 p-3 text-[13px] shadow-lg backdrop-blur sm:bottom-6 sm:right-5"
      aria-live="polite"
    >
      <div className="flex items-center gap-2">
        <span className="size-2.5 shrink-0 animate-pulse rounded-full bg-emerald-500" />
        <span className="truncate font-semibold">In flow · {node}</span>
      </div>
      <div className="mt-1 flex justify-between text-muted-foreground">
        <span>
          ⏱ {mm}:{ss}
        </span>
        <span className="truncate pl-2">Node: {node}</span>
      </div>
      <div className="mt-2 h-[5px] overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-teal-400 transition-[width] duration-200"
          style={{ width: `${progress}%` }}
        />
      </div>
    </aside>
  );
}

/* ---------- Architect toolbar ---------- */
export function Toolbar() {
  return (
    <header className="sticky top-0 z-40 -mx-6 mb-10 flex flex-wrap items-center justify-between gap-3 border-b bg-background/85 px-6 py-3 backdrop-blur">
      <div className="flex flex-wrap items-center gap-2.5 text-sm">
        <span className="flex size-7 items-center justify-center rounded-lg bg-blue-600 font-bold text-white">
          ⌘
        </span>
        <span>
          Architect <span className="text-muted-foreground">/</span>{" "}
          <strong>Thahmid_Zuberi_Main_Flow</strong>
        </span>
        <span className="rounded-full border px-2 py-0.5 text-[11px] text-muted-foreground">
          Saved
        </span>
        <span className="rounded-full border border-emerald-500/60 px-2 py-0.5 text-[11px] text-emerald-600 dark:text-emerald-400">
          Published
        </span>
      </div>
      <div className="flex items-center gap-3">
        <span className="hidden text-[13px] text-muted-foreground sm:block">
          Validate ✓
        </span>
        <a
          href="#contact"
          className="rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-blue-500"
        >
          Transfer to Thahmid →
        </a>
      </div>
    </header>
  );
}
