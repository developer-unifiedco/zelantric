import {
  ChartNoAxesCombined, Compass, Blocks, Fingerprint, Handshake, Waypoints,
  ClipboardList, ScanSearch, DraftingCompass, Store, BriefcaseBusiness, Landmark, Users,
} from "lucide-react";

export const email = "hello@zelantric.example";
export const links = [
  ["About", "about"], ["Licensing", "licensing"], ["Approach", "approach"], ["Contact", "contact"],
];

export const areas = [
  {
    title: "Brand IP ownership", photo: "anthea", href: "#brand",
    text: "We develop and own brand names, visual identities and the design assets partners use.",
  },
  {
    title: "Structured licensing", photo: "confer", href: "#licensing",
    text: "We define where partners can use the brand and what each licence allows them to do.",
  },
  {
    title: "Market execution", photo: "aviation", href: "#partners",
    text: "We plan market entry with independent operators who manage local teams, suppliers and customer service.",
  },
];

export const services = [
  {
    id: "strategy", title: "Strategy & business advisory", tag: "Business planning", icon: Compass,
    text: "We help founders decide which markets to enter, who their customers are and how the business will earn revenue. A business plan sets out the assumptions to test before they commit resources.",
  },
  {
    id: "projects", title: "Project development & management", tag: "Planning", icon: ClipboardList,
    text: "We turn project objectives into milestones, agree who is responsible for each decision and coordinate the work from the first brief through to handover.",
  },
  {
    id: "brand", title: "Brand & intellectual property development", tag: "Licensing", icon: Fingerprint,
    text: "We develop and manage brand identities. For each licence, we document the brand assets, permitted uses, territory and quality standards.",
  },
  {
    id: "systems", title: "Business systems & operating models", tag: "Operations", icon: Blocks,
    text: "We map everyday decisions and routines. Partners receive an operating model that covers roles, service standards and how to report performance across locations.",
  },
  {
    id: "markets", title: "Market development & strategic partnerships", tag: "Market entry", icon: Waypoints,
    text: "We assess a market with prospective partners, identify what needs to change locally and plan how to launch. Independent operators handle local delivery.",
  },
  {
    id: "design", title: "Design & development consultancy", tag: "Design planning", icon: DraftingCompass,
    text: "We help teams define their design requirements, prepare a project brief and coordinate the specialist expertise needed to take a design into development.",
  },
];

export const licensing = [
  {
    id: "brand-rights", title: "Which brand assets can a partner use?", tag: "Brand rights", photo: "praxis",
    text: "A licence identifies the brand name, design files and other intellectual property available to an operator. Zelantric retains ownership and agrees on the permitted uses with the partner.",
  },
  {
    id: "territory", title: "Where does the licence apply?", tag: "Market scope", photo: "hospitality",
    text: "Partners agree on the market, sales channels and duration of the licence. A clear scope helps each operator plan its investment and understand when expansion needs a separate agreement.",
  },
  {
    id: "operations", title: "Who runs the business?", tag: "Responsibilities", photo: "meridian",
    text: "The independent operating partner hires and manages the team, selects local suppliers and serves customers. Zelantric defines the brand standards and advises on the operating model.",
  },
  {
    id: "expansion", title: "When is it time to expand?", tag: "Growth planning", photo: "property",
    text: "Before entering another market, we review customer demand, operating costs and the partner’s capacity to maintain quality. Those findings guide the decision about where and when to grow.",
  },
];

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
  [Users, "Strategic partners", "Enter a new market", "A partner with local knowledge can help identify demand and find suitable operators. Together we decide how to adapt the business model and divide responsibilities."],
] as const;

export const questions = [
  { label: "Zelantric", items: [
    ["What does Zelantric do?", "We are a business development and strategic consultancy group. We develop business models, manage brand intellectual property and structure licensing agreements with independent operators."],
    ["Where is Zelantric based?", "We are based in the United Arab Emirates. Our work includes assessing opportunities in other markets with local partners."],
    ["Can you help with an early-stage idea?", "Yes. Start with the customer you have in mind, the problem you want to solve and the market you would like to enter."],
  ] },
  { label: "Licensing", items: [
    ["What should I bring to a licensing discussion?", "Start with the market you know, the customer you want to reach and your experience running a business. These details help us identify the operating requirements."],
    ["Who owns the intellectual property?", "Zelantric retains ownership of its brand IP. A licence gives the operating partner permission to use specified assets under agreed terms."],
    ["Who runs the local business?", "The independent operator manages local delivery, people, suppliers and the approvals required for its activities."],
  ] },
  { label: "Partnerships", items: [
    ["Who can partner with Zelantric?", "We welcome conversations with business operators, investors, professional service providers and strategic partners."],
    ["What should I include in my enquiry?", "Tell us about your experience, the market you know and the role you would like to play. A short overview is enough to begin."],
    ["How do you choose a partner?", "We consider relevant experience, local knowledge, the resources needed for delivery and whether both sides can agree on responsibilities."],
  ] },
];
