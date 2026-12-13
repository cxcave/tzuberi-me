export const JOBS = [
  {
    id: "exp-01",
    type: "Task · Current Assignment",
    title: "Senior Contact Center Engineer — WxCC & Genesys Cloud",
    org: "Presidio",
    when: "April 2026 – Present · Remote",
    bullets: [
      "Architect and deploy Cisco Webex Contact Center (WxCC) and Genesys Cloud CX solutions for enterprise clients across healthcare, financial services, and legal verticals.",
      "Lead end-to-end platform implementations including IVR design, omnichannel routing, agent desktop configuration, and CRM integrations.",
      "Drive platform modernization, migrating legacy on-premise systems to cloud-native architectures with zero-downtime cutover strategies.",
      "Collaborate with client stakeholders to define CX strategy, establish KPIs, and deliver platform roadmaps aligned with business objectives.",
      "Mentor junior engineers and serve as SME for pre-sales technical engagements and RFP responses.",
    ],
  },
  {
    id: "exp-02",
    type: "Task",
    title: "Genesys Cloud CX Platform Architect",
    org: "WelbeHealth",
    when: "August 2024 – April 2026 · Remote",
    bullets: [
      "Led architecture and deployment of Genesys Cloud CX supporting PACE care coordination teams.",
      "Designed complex routing, skills-based routing, and callback flows, reducing average handle time (AHT) by 18%.",
      "Built Salesforce CTI integration enabling screen-pop, click-to-dial, and automated after-call work for 200+ agents.",
      "Partnered with IT security and compliance to ensure HIPAA-compliant data handling.",
      "Configured Genesys Cloud Agent Copilot to surface knowledge and guidance from live transcripts, and Supervisor Copilot / Virtual Supervisor for AI interaction summaries and automated QA scoring.",
    ],
  },
  {
    id: "exp-03",
    type: "Task",
    title: "Routing Consultant",
    org: "Apple",
    when: "August 2022 – August 2024 · Remote",
    bullets: [
      "Senior routing consultant for Apple's global contact center infrastructure, supporting millions of customer interactions annually.",
      "Designed and optimized IVR call flows and routing strategies across Genesys platforms to improve CSAT and reduce operational costs.",
      "Collaborated with product, operations, and analytics teams to find routing inefficiencies and implement data-driven improvements.",
      "Developed documentation and training materials for routing logic across global teams; supported incident response and platform stability for Tier-1 production routing.",
    ],
  },
  {
    id: "exp-04",
    type: "Task · Team Lead",
    title: "Senior Cloud Engineer — Team Lead",
    org: "Sun Life Financial",
    when: "July 2020 – August 2022 · Remote / Toronto, ON",
    bullets: [
      "Led a team of cloud engineers responsible for enterprise contact center platforms serving 500+ agents.",
      "Spearheaded migration from legacy Genesys PureConnect to Genesys Cloud CX — delivered on time and 10% under budget.",
      "Designed AWS EC2-based infrastructure for contact center hosting, achieving a 99.9% uptime SLA.",
      "Established engineering standards, code review processes, and operational runbooks.",
    ],
  },
  {
    id: "exp-05",
    type: "Task",
    title: "Genesys Developer",
    org: "IBM Canada",
    when: "September 2019 – June 2020 · Montreal, QC",
    bullets: [
      "Developed and customized Genesys platform solutions for enterprise clients — call routing, IVR applications, and reporting dashboards.",
      "Built integrations between Genesys and third-party CRM and workforce management systems via REST APIs and web services.",
      "Participated in Agile delivery sprints, planning, backlog grooming, and retrospectives.",
    ],
  },
  {
    id: "exp-06",
    type: "Task · Where It Started",
    title: "Application Specialist",
    org: "Bell Canada",
    when: "February 2016 – September 2019 · Montreal, QC",
    bullets: [
      "Supported and administered Bell Canada's enterprise contact center applications, including Genesys voice platforms and supporting middleware.",
      "Troubleshot complex routing and application issues in production, maintaining sub-4-hour mean time to resolution (MTTR).",
      "Translated stakeholder requirements into technical platform configurations; contributed to upgrades, patch management, and disaster recovery planning.",
    ],
  },
];

export const BRANCHES = [
  {
    id: "branch-healthcare",
    icon: "✚",
    color: "bg-rose-500",
    type: "Branch · Healthcare Space",
    title: "CX Architect — Healthcare Space",
    when: "September 2025 – Present · Remote",
    bullets: [
      "Project-based engagement delivering specialized Genesys Cloud CX architecture in the healthcare space.",
      "Design and implement contact center architecture supporting value-based care coordination across multiple states.",
      "Optimize patient communication flows and IVR journeys to improve first-contact resolution (FCR) and patient satisfaction.",
      "Integrate Genesys Cloud CX with Salesforce Health Cloud and EHR platforms for a unified agent desktop and 360° patient view.",
      "Advise clinical operations leadership on platform capabilities, HIPAA compliance, and scalability planning.",
      "Configured and deployed Genesys Cloud Copilot for administrators — natural-language assistance for routine user and queue management, including bulk queue membership updates.",
      "Integrated ElevenLabs with Genesys — both the TTS connector and the Audio Connector — facilitating seamless handoffs between the two platforms for inbound and outbound, while maintaining a unified voice across the customer experience for the agentic AI agent.",
      "Result: patient outreach up 70% and 90% savings from increased deflection and containment — the agentic agent now resolves patient interactions end-to-end, without live agents.",
    ],
  },
  {
    id: "branch-realestate",
    icon: "⌂",
    color: "bg-teal-500",
    type: "Branch · Real Estate Space",
    title: "Solution Architect — Real Estate Space",
    when: "2026 – Present · Remote",
    bullets: [
      "Solution Architect for a full contact center migration off Natterbox and onto Genesys Cloud CX.",
      "Incorporating Genesys Cloud CX inside Salesforce for a unified agent experience.",
      "Designing self-service bots to deflect and resolve routine inquiries before they reach an agent.",
      "Deploying Agent Copilot and Supervisor Copilot for real-time guidance, summaries, and QA insight.",
      "Own the end-to-end solution architecture for the migration — routing, integrations, and cutover.",
    ],
  },
  {
    id: "branch-telecom",
    icon: "☎",
    color: "bg-amber-500",
    type: "Branch · Telecommunications Space",
    title: "Lead Developer — Telecommunications Space",
    when: "First Royal Z Tech contract",
    bullets: [
      "The very first Royal Z Tech contract — Lead Developer in the telecommunications space.",
      "Led development for the migration from Genesys Engage to Genesys Multicloud CX.",
      "Modernized routing and platform components as part of the move from on-premise Engage to cloud CX.",
    ],
  },
];

export const COMPETENCIES = [
  "Genesys Cloud CX Architecture",
  "Cisco WxCC",
  "Contact Center Platform Strategy",
  "Omnichannel Routing Design",
  "Salesforce CRM Integration",
  "AWS Cloud Infrastructure",
  "IVR / Flow Design & Optimization",
  "API & Webhook Integration",
  "Team Leadership",
  "Platform Migration & Modernization",
  "SLA Governance",
  "Vendor & Stakeholder Management",
  "AI Workflows & Agentic Virtual Agents",
];

export const TECH_SKILLS: [string, string][] = [
  ["Platforms", "Genesys Cloud CX · Cisco Webex Contact Center (WxCC) · Genesys Multicloud · Genesys Engage"],
  ["CRM", "Salesforce Sales Cloud · Health Cloud · Service Cloud · CTI Integration"],
  ["Cloud", "AWS (EC2, S3, CloudWatch) · Microsoft Azure (familiarity)"],
  ["Languages & Tools", "JavaScript · REST APIs · Webhooks · Postman · Git"],
  ["Other", "IVR Design · Workforce Management (WFM) · HIPAA Compliance · Agile / Scrum"],
];

export const CERTS: [string, string][] = [
  ["Genesys Cloud CX: Architect", "GCX-ARC · 2026"],
  ["Genesys Cloud CX: Outbound", "GCX-OD · 2026"],
  ["Genesys Cloud: Professional Developer", "GCX-GCD · 2026"],
  ["Genesys Cloud: Professional", "GC-GCP · 2025"],
  ["Salesforce Certified Administrator", "SCA · 2025"],
  ["Genesys Certified Professional", "SIP Server 8 Consultant · 2021"],
  ["Genesys Certified Professional", "Inbound Voice 8.5 Consultant · 2018"],
];

export const TRAINING = [
  "Genesys Cloud CX: Implementation",
  "Genesys Cloud CX: Contact Center Administration",
  "Genesys Cloud CX: Reporting & Analytics",
  "Genesys Cloud: API Fundamentals",
  "AWS Cloud Practitioner",
  "Genesys Designer for Developers 8.5",
  "Genesys eServices 8.1",
  "Genesys Outbound Contact 8.1",
  "Genesys SIP Server 8.1",
];
