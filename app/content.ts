import {
  ChartNoAxesCombined, Compass, Blocks, Fingerprint, Handshake, Waypoints,
  ClipboardList, ScanSearch, Network, Store, BriefcaseBusiness, Landmark, Users,
} from "lucide-react";

export const email = "hello@zelantric.example";
export const links = [
  ["About", "about"], ["Concepts", "concepts"], ["Approach", "approach"], ["Contact", "contact"],
];

export const services = [
  {
    id: "strategy", title: "Strategy & business advisory", tag: "Business planning", icon: Compass,
    text: "We help founders decide which markets to enter, who their customers are and how the business will earn revenue. A business plan sets out the assumptions to test before they commit resources.",
  },
  {
    id: "projects", title: "Project development", tag: "Design & management", icon: ClipboardList,
    text: "We plan milestones, coordinate design and development work with professional advisers, and agree who is responsible for each decision. We follow the project from the first brief through to handover.",
  },
  {
    id: "brand", title: "Brand & intellectual property", tag: "Licensing", icon: Fingerprint,
    text: "We develop brand identities and define how operators can use them. For a licensed concept, we document the brand assets, permitted uses, territory and quality standards.",
  },
  {
    id: "systems", title: "Business systems", tag: "Operating models", icon: Blocks,
    text: "We map the decisions and daily routines behind a business. Partners receive an operating model that covers roles, service standards and how to report performance across locations.",
  },
  {
    id: "markets", title: "Market development", tag: "Strategic partnerships", icon: Waypoints,
    text: "We assess a market with prospective partners, identify what needs to change locally and plan how to launch. Independent operators handle local delivery.",
  },
];

export const concepts = [
  {
    id: "hospitality", title: "A coastal retreat", tag: "Hospitality",
    text: "What would guests recognise at a second location? A shared booking experience and welcome ritual could connect two independent hotels while leaving each host free to work with local guides and suppliers.",
  },
  {
    id: "retail", title: "The neighbourhood farm shop", tag: "Retail",
    text: "A range of seasonal goods could share one packaging system. A licence would cover the identity and display standards, while the shopkeeper would choose producers and manage stock.",
  },
  {
    id: "aviation", title: "A private flight concierge", tag: "Aviation",
    text: "One enquiry process could give travellers a consistent experience across destinations. Licensed aviation operators would arrange and operate each flight, with the brand owner responsible for the service guidelines.",
  },
  {
    id: "property", title: "A collection of residences", tag: "Real estate",
    text: "A residential collection could use a common design brief and resident welcome guide. Local property managers would handle maintenance and day-to-day resident care.",
  },
];

export const principles = [
  [Compass, "Business strategy", "Decide who the venture serves and what makes it viable."],
  [Fingerprint, "Brand ownership", "Define which names, designs and materials the licence covers."],
  [Network, "Operating model", "Give each partner clear responsibilities and shared standards."],
  [ChartNoAxesCombined, "Local growth", "Use what operators learn in one market to plan the next launch."],
] as const;

export const stages = [
  [ScanSearch, "Discover", "Identify the customer, the market and the commercial potential of the idea."],
  [ClipboardList, "Develop", "Set a strategy and agree on the milestones for bringing the idea to market."],
  [Blocks, "Structure", "Define how the business operates, who owns the IP and what partners can license."],
  [Handshake, "Collaborate", "Bring together independent operators, advisers and strategic partners."],
  [ChartNoAxesCombined, "Enable growth", "Review the launch with operators and assess where the model could work next."],
] as const;

export const partners = [
  [Store, "Business operators", "Run a local business", "An operator manages staff, suppliers and customers in a specific market. We agree on the brand standards and the scope of the licence together."],
  [Landmark, "Investors", "Assess an opportunity", "Investors need to understand how a venture earns revenue and where capital will go. We outline the business model, key assumptions and proposed milestones."],
  [BriefcaseBusiness, "Professional advisers", "Contribute specialist expertise", "Designers and other professional service providers bring specialist knowledge to a project. We coordinate their work against the agreed brief and timeline."],
  [Users, "Strategic partners", "Enter a new market", "A partner with local knowledge can help identify demand and find suitable operators. Together we decide how to adapt the concept and divide responsibilities."],
] as const;

export const questions = [
  { label: "Zelantric", items: [
    ["What does Zelantric do?", "We develop business concepts, manage brand intellectual property and structure licensing agreements with independent operating partners."],
    ["Where is Zelantric based?", "We are based in the United Arab Emirates. Our work includes assessing opportunities in other markets with local partners."],
    ["Can you help with an early-stage idea?", "Yes. Start with the customer you have in mind, the problem you want to solve and the market you would like to enter."],
    ["Are the concepts on this site client projects?", "No. The concepts illustrate how licensing and operating models could work in different industries."],
  ] },
  { label: "Licensing", items: [
    ["What can a licence cover?", "It can cover a brand name, visual identity, design materials and agreed operating procedures. The licence sets the territory, duration and conditions of use."],
    ["Who owns the intellectual property?", "Zelantric retains ownership of its brand IP. A licence gives the operating partner permission to use specified assets under agreed terms."],
    ["Who runs the local business?", "The independent operator manages local delivery, people, suppliers and the approvals required for its activities."],
  ] },
  { label: "Partnerships", items: [
    ["Who can partner with Zelantric?", "We welcome conversations with business operators, investors, professional service providers and strategic partners."],
    ["What should I include in my enquiry?", "Tell us about your experience, the market you know and the role you would like to play. A short overview is enough to begin."],
    ["How do you choose a partner?", "We consider relevant experience, local knowledge, the resources needed for delivery and whether both sides can agree on responsibilities."],
  ] },
];
