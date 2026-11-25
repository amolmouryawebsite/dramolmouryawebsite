import { programs as sitePrograms } from "./site";

export const programsPageData = {
  hero: {
    eyebrow: "5 Proven Growth Programs",
    title: "Real Estate Leadership & Growth Programs",
    description: "Structured pathways tailored for every tier of the industry — from practical sales closing for agents and brokers, to 1-on-1 CEO coaching, whole-team training, and ₹1,500 Cr+ enterprise board consultation."
  },
  cta: {
    title: "Ready to Scale Your Deals?",
    label: sitePrograms.cta.label,
    href: sitePrograms.cta.href,
  },
  process: {
    eyebrow: "Systematic Implementation",
    title: "The 4-Stage Scaling Pathway",
    steps: [
      {
        title: "Step 1: Choose Your Growth Stage",
        text: "Select the program matching your revenue tier — from the 2-Month Launchpad to 100 Cr+ Enterprise Consultation."
      },
      {
        title: "Step 2: Master High-Ticket SOPs",
        text: "Deploy proven buyer qualification scripts, client negotiation frameworks, and structured lead acquisition."
      },
      {
        title: "Step 3: Install Autonomous Systems",
        text: "Build self-operating teams and written daily frameworks so deals close predictably without founder micromanagement."
      },
      {
        title: "Step 4: Achieve Market Dominance",
        text: "Scale compounding cash flow, secure exclusive developer mandates, and establish unshakeable market authority."
      }
    ]
  },
  items: [
    {
      ...sitePrograms.items[0], // RGC Champions Launchpad
      image: "/images/Rgc-Champions-Launchpad-Banner-1024x1024.png",
      knowMoreUrl: "https://onlineworkshop.dramolmourya.com/"
    },
    {
      ...sitePrograms.items[1], // RGC Mastermind Training
      image: "/images/photo_3_2026-05-22_14-29-22-1024x1024.jpg",
    }
  ]
};
