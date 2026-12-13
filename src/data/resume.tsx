import {
  Briefcase,
  GraduationCap,
  Headphones,
  Home,
  Linkedin,
  Mail,
  Menu,
  Network,
  Wrench,
} from "lucide-react";

export const DATA = {
  name: "Thahmid Zuberi",
  initials: "TZ",
  url: "https://www.tzuberi.me",
  location: "Quincy, MA",
  description:
    "Contact Center Platform Architect — Genesys Cloud CX, Cisco WxCC, Salesforce integration and AI-powered CX. Welcome to my flow.",
  summary:
    "Results-driven Contact Center Platform Architect and engineering leader with 10+ years designing, deploying, and optimizing enterprise-grade contact center solutions. Deep expertise in Genesys Cloud CX, Cisco Webex Contact Center (WxCC), cloud infrastructure, and CX transformation — leading platform migrations and cross-functional teams for Fortune 500 clients and healthcare organizations.",
  avatarUrl: "/headshot.jpg",
  navbar: [
    { href: "#entry", label: "Entry", icon: Home },
    { href: "#menu", label: "Main Menu", icon: Menu },
    { href: "#experience", label: "Experience", icon: Briefcase },
    { href: "#royalz", label: "Royal Z Tech", icon: Network },
    { href: "#skills", label: "Skills", icon: Wrench },
    { href: "#education", label: "Education", icon: GraduationCap },
    { href: "#contact", label: "Transfer to Thahmid", icon: Headphones },
  ],
  contact: {
    email: "thahmid.zuberi@royalztech.com",
    social: {
      LinkedIn: {
        url: "https://www.linkedin.com/in/thahmid-zuberi",
        icon: Linkedin,
        navbar: true,
      },
      Email: {
        url: "mailto:thahmid.zuberi@royalztech.com",
        icon: Mail,
        navbar: true,
      },
    },
  },
} as const;
