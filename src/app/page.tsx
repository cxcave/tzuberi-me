/* eslint-disable @next/next/no-img-element */
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import {
  CallHud,
  Connector,
  FlowNode,
  MainMenu,
  PromptLabel,
  SectionHead,
  Toolbar,
  Typewriter,
} from "@/components/flow/flow";
import { Badge } from "@/components/ui/badge";
import { BRANCHES, CERTS, COMPETENCIES, JOBS, TECH_SKILLS, TRAINING } from "@/data/content";
import { DATA } from "@/data/resume";

const METRICS: [string, string][] = [
  ["10+", "Years in CX platforms"],
  ["-18%", "Average handle time"],
  ["99.9%", "Uptime SLA achieved"],
  ["500+", "Agents supported"],
];

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-foreground/90">
      {items.map((b) => (
        <li key={b.slice(0, 48)}>{b}</li>
      ))}
    </ul>
  );
}

export default function Page() {
  return (
    <main className="flow-canvas relative">
      <Toolbar />
      <CallHud />

      {/* ===== ENTRY ===== */}
      <FlowNode
        id="entry"
        node="Entry — Welcome Prompt"
        icon="▶"
        iconClass="bg-emerald-500"
        type="Start · Play Audio"
        nodeId="tz-001"
      >
        <PromptLabel />
        <Typewriter text="“Welcome to the contact center of Thahmid Zuberi. Your call is very important to us — mostly because you're probably here to hire him.”" />
        <div className="mt-4 flex flex-col gap-6 sm:flex-row">
          <BlurFade delay={0.05}>
            <img
              src="/headshot.jpg"
              alt="Portrait of Thahmid Zuberi"
              width={900}
              height={643}
              className="aspect-[4/4.4] w-full max-w-[300px] rounded-2xl border object-cover object-[center_15%] shadow-lg sm:w-[215px]"
            />
          </BlurFade>
          <div className="min-w-0 flex-1">
            <BlurFadeText
              className="text-4xl font-semibold tracking-tighter sm:text-5xl"
              yOffset={8}
              text={DATA.name}
            />
            <p className="mt-1 text-lg font-semibold text-blue-600 dark:text-blue-400">
              Contact Center Platform Architect
            </p>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {DATA.summary}
            </p>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <Badge variant="secondary">📍 {DATA.location}</Badge>
          <a href={`mailto:${DATA.contact.email}`}>
            <Badge variant="outline" className="hover:border-blue-500">
              ✉ {DATA.contact.email}
            </Badge>
          </a>
          <a
            href="https://www.linkedin.com/in/thahmid-zuberi"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Badge variant="outline" className="hover:border-blue-500">
              in linkedin.com/in/thahmid-zuberi
            </Badge>
          </a>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {METRICS.map(([value, label]) => (
            <div
              key={label}
              className="rounded-xl border bg-background/60 px-3 py-3 text-center"
            >
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {value}
              </div>
              <div className="text-xs text-muted-foreground">{label}</div>
            </div>
          ))}
        </div>
        <p className="mt-5 text-center text-sm text-muted-foreground">
          Scroll to stay on the line — the flow will route you{" "}
          <span className="inline-block animate-bounce">↓</span>
        </p>
      </FlowNode>

      <Connector label="on success" />

      {/* ===== MAIN MENU ===== */}
      <FlowNode
        id="menu"
        node="Main Menu"
        icon="☰"
        iconClass="bg-violet-600"
        type="Menu · Collect Input"
        nodeId="tz-002"
      >
        <PromptLabel />
        <p className="italic text-amber-600 dark:text-amber-300">
          “Please listen carefully, as our menu options have recently changed —
          he&apos;s added AI copilots. Press, tap, click, or use your
          keyboard:”
        </p>
        <MainMenu />
      </FlowNode>

      <Connector label="caller chose 1" />

      {/* ===== EXPERIENCE ===== */}
      <SectionHead
        id="experience"
        tag="Transfer to Flow · Experience_Flow"
        title="Professional Experience"
        prompt="“Routing you through ten years of contact centers. Please hold — actually, don't. There's no hold music, just results.”"
      />
      <div className="mt-6">
        {JOBS.map((job, i) => (
          <div key={job.id}>
            {i > 0 && <Connector />}
            <FlowNode
              node={job.org}
              icon="▣"
              type={job.type}
              nodeId={job.id}
            >
              <h3 className="text-lg font-semibold">{job.title}</h3>
              <p className="font-medium text-muted-foreground">
                {job.org}
                <span className="block text-sm font-normal">{job.when}</span>
              </p>
              <Bullets items={job.bullets} />
            </FlowNode>
          </div>
        ))}
      </div>

      <Connector label="caller chose 2" />

      {/* ===== ROYAL Z TECH ===== */}
      <SectionHead
        id="royalz"
        tag="Reusable Flow · Royal_Z_Tech_Flow"
        title="Royal Z Tech"
        prompt="“Now entering the Royal Z Tech subflow. One architect, three industries. Please select your vertical — or scroll through all three.”"
        amber
      />
      <div className="my-8 flex justify-center" aria-hidden>
        <div className="flex size-[150px] rotate-45 items-center justify-center rounded-2xl border border-violet-500/70 bg-violet-500/10 sm:size-[170px]">
          <span className="-rotate-45 text-center text-sm">
            Decision
            <br />
            <small className="font-mono text-[10px] text-muted-foreground">
              Caller.Intent == ?
            </small>
          </span>
        </div>
      </div>
      <div className="grid gap-5">
        {BRANCHES.map((branch) => (
          <FlowNode
            key={branch.id}
            node={`Royal Z Tech — ${branch.title.split("— ")[1]}`}
            icon={branch.icon}
            iconClass={branch.color}
            type={branch.type}
          >
            <h3 className="text-lg font-semibold">{branch.title}</h3>
            <p className="font-medium text-muted-foreground">
              Royal Z Tech
              <span className="block text-sm font-normal">{branch.when}</span>
            </p>
            <Bullets items={branch.bullets} />
          </FlowNode>
        ))}
      </div>
      <p className="mt-5 text-center text-sm text-muted-foreground">
        ↩ All three branches return to the main flow.{" "}
        <a href="#menu" className="text-blue-600 underline dark:text-blue-400">
          Jump back to menu
        </a>
      </p>

      <Connector label="caller chose 3" />

      {/* ===== SKILLS ===== */}
      <SectionHead
        id="skills"
        tag="Data Action · Set Participant Data"
        title="Skills & Core Competencies"
        prompt="“Setting participant attributes. Skillset retrieved successfully — no error handling required.”"
      />
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <FlowNode node="Competencies" icon="{ }" iconClass="bg-amber-500" type="Core Competencies">
          <div className="flex flex-wrap gap-2">
            {COMPETENCIES.map((c) => (
              <Badge key={c} variant="secondary" className="text-[13px]">
                {c}
              </Badge>
            ))}
          </div>
        </FlowNode>
        <FlowNode node="Technical Skills" icon="</>" iconClass="bg-amber-500" type="Technical Skills">
          <div className="space-y-2.5 text-[15px]">
            {TECH_SKILLS.map(([k, v]) => (
              <p key={k}>
                <strong>{k}:</strong>{" "}
                <span className="text-muted-foreground">{v}</span>
              </p>
            ))}
          </div>
        </FlowNode>
      </div>

      <Connector label="caller chose 4" />

      {/* ===== CERTIFICATIONS ===== */}
      <SectionHead
        id="certifications"
        tag="Verify Caller · Identity Confirmed ✓"
        title="Certifications"
        prompt="“Identity and credentials verified. This caller is, in fact, certified.”"
      />
      <div className="mt-6">
        <FlowNode node="Certifications" icon="✓" iconClass="bg-emerald-500" type="Credentials">
          <div className="grid gap-3 sm:grid-cols-2">
            {CERTS.map(([name, code]) => (
              <div key={code} className="rounded-xl border bg-background/60 px-4 py-3">
                <div className="font-semibold">{name}</div>
                <div className="text-sm text-muted-foreground">{code}</div>
              </div>
            ))}
          </div>
        </FlowNode>
      </div>

      <Connector label="caller chose 5" />

      {/* ===== EDUCATION ===== */}
      <SectionHead
        id="education"
        tag="Data Action · Education_Flow"
        title="Education & Training"
      />
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <FlowNode node="Education" icon="🎓" iconClass="bg-amber-500" type="Education">
          <h3 className="font-semibold">
            Bachelor of Engineering (B.Eng) — Electrical Engineering
          </h3>
          <p className="mt-1 text-muted-foreground">
            Concordia University
            <span className="block text-sm">Montreal, QC · 2015</span>
          </p>
        </FlowNode>
        <FlowNode node="Training" icon="📚" iconClass="bg-amber-500" type="Professional Training">
          <div className="flex flex-wrap gap-2">
            {TRAINING.map((t) => (
              <Badge key={t} variant="secondary" className="text-[13px]">
                {t}
              </Badge>
            ))}
          </div>
        </FlowNode>
      </div>

      <Connector label="caller chose 6" />

      {/* ===== CONTACT ===== */}
      <FlowNode
        id="contact"
        node="Transfer to Agent"
        icon="🎧"
        iconClass="bg-teal-500"
        type="Transfer to ACD · Queue: Thahmid_Zuberi"
        nodeId="tz-end"
      >
        <PromptLabel />
        <p className="italic text-amber-600 dark:text-amber-300">
          “Please hold while we transfer you to the architect himself.
          Estimated wait time: one email.”
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight">
          Speak to Thahmid
        </h2>
        <p className="mt-2 text-muted-foreground">
          Building, migrating, or modernizing a contact center? Routing
          something that refuses to route? This is the queue you want.
        </p>
        <div className="mt-5 flex items-center gap-4 rounded-2xl border bg-background/60 p-4">
          <img
            src="/headshot.jpg"
            alt="Thahmid Zuberi"
            className="size-14 shrink-0 rounded-full border-2 border-teal-500 object-cover object-[center_18%]"
          />
          <div className="flex flex-col text-sm text-muted-foreground">
            <strong className="text-base text-foreground">Thahmid Zuberi</strong>
            <span>
              <span className="mr-1.5 inline-block size-2 rounded-full bg-emerald-500" />
              Agent status: Available · Bullseye routing: first in queue
            </span>
            <span>Quincy, MA · Remote</span>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={`mailto:${DATA.contact.email}`}
            className="rounded-lg bg-emerald-500 px-5 py-2.5 font-semibold text-emerald-950 transition hover:brightness-110"
          >
            ✉ Email Thahmid
          </a>
          <a
            href="https://www.linkedin.com/in/thahmid-zuberi"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border px-5 py-2.5 font-semibold transition hover:border-blue-500"
          >
            Connect on LinkedIn
          </a>
        </div>
      </FlowNode>

      <Connector label="wrap-up" />

      {/* ===== DISCONNECT ===== */}
      <FlowNode
        node="Disconnect"
        icon="✕"
        iconClass="bg-rose-500"
        type="Disconnect"
        className="mx-auto max-w-xl"
      >
        <p className="italic text-amber-600 dark:text-amber-300">
          “Thank you for calling Thahmid Zuberi. Your interaction has been
          recorded for quality and training purposes — and, with luck, a job
          offer. Goodbye.”
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          Wrap-up codes:
          {["Hired", "Interview Scheduled", "Contract Signed", "Callback Requested"].map(
            (code) => (
              <Badge key={code} variant="secondary">
                {code}
              </Badge>
            )
          )}
        </div>
        <a
          href="#entry"
          className="mt-5 inline-block rounded-lg border px-4 py-2 text-sm font-semibold transition hover:border-blue-500"
        >
          ↺ Restart the flow
        </a>
      </FlowNode>

      <footer className="mt-12 text-center text-[13px] text-muted-foreground">
        <p>
          tzuberi.me · Thahmid Zuberi — Contact Center Platform Architect ·
          Flow version 2.0
        </p>
        <p className="mt-1 text-xs">
          Built to resemble a Genesys Cloud Architect / Webex Contact Center
          flow, on a Next.js + shadcn/ui + Magic UI foundation. No callers
          were kept on hold in the making of this resume.
        </p>
      </footer>
    </main>
  );
}
