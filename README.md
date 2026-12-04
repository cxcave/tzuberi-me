# tzuberi.me — Thahmid Zuberi, Interactive Resume

A web-based resume styled as an interactive IVR call flow — the kind you'd
build in Genesys Cloud Architect or Cisco Webex Contact Center Flow Designer.

- Scroll to travel down the flow: nodes light up as the "call" reaches them,
  a live HUD shows call time, current node, and flow progress.
- Use the Main Menu, the DTMF keypad, or your keyboard (1–6) to route
  yourself to Experience, the Royal Z Tech subflow, Skills, Certifications,
  Education, or straight to the agent.

Static site (HTML/CSS/JS, no build step). Deployed on Vercel, DNS on
Cloudflare, source on GitHub. Completely independent of any other project.

## Local preview
```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## Content rules
- Resume is the source of truth.
- Royal Z Tech healthcare work is described generically as "the healthcare
  space" — no client name.
- Royal Z Tech real-estate work (Natterbox → Genesys Cloud CX migration,
  Salesforce, self-service bots, Agent/Supervisor Copilot) is described
  generically as "the real estate space."
- First Royal Z Tech contract is described generically as "the
  telecommunications space" — no client name — Lead Developer,
  Genesys Engage → Genesys Multicloud CX.
