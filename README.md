# tzuberi.me — Thahmid Zuberi, Interactive Resume

A web-based resume styled as an interactive IVR call flow — the kind you'd
build in Genesys Cloud Architect or Cisco Webex Contact Center Flow Designer.

- Scroll to travel down the flow: nodes light up as the "call" reaches them,
  a live HUD shows call time, current node, and flow progress.
- Use the Main Menu, the DTMF keypad, your keyboard (1–6), or the dock at
  the bottom to route yourself to Experience, the Royal Z Tech subflow,
  Skills, Certifications, Education, or straight to the agent.

## Stack

Next.js, React, TypeScript, Tailwind CSS, shadcn/ui, Magic UI (BlurFade,
Dock, FlickeringGrid), and Motion — based on the MIT-licensed
[dillionverma/portfolio](https://github.com/dillionverma/portfolio) template
(see LICENSE), rebuilt around the call-flow concept. Deployed on Vercel,
DNS on Cloudflare, source on GitHub. Completely independent of any other
project.

## Local preview

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Content rules

- Resume is the source of truth.
- Royal Z Tech engagements are described by industry only, never by client
  name: the healthcare space, the real estate space (Natterbox → Genesys
  Cloud CX migration, Salesforce, self-service bots, Agent/Supervisor
  Copilot — Solution Architect), and the telecommunications space (first
  contract, Lead Developer, Genesys Engage → Genesys Multicloud CX).
- Healthcare highlights include the ElevenLabs + Genesys integration (TTS
  and Audio connectors, seamless inbound/outbound handoffs, unified voice
  for the agentic AI agent): outreach +70%, 90% savings from deflection
  and containment.
