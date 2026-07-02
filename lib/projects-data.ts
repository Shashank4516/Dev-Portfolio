import type { ProjectRecord } from "@/lib/projects-types";

export type {
  CaseStudy,
  ProjectIconKey,
  ProjectImage,
  ProjectRecord,
  TechItem,
} from "@/lib/projects-types";

export {
  getPrimaryProjectImage,
  PROJECT_CARD_ASPECT_RATIO,
} from "@/lib/projects-types";

export const PROJECTS: ProjectRecord[] = [
  {
    id: "loom",
    slug: "loom",
    icon: "sparkles",
    iconLabel: "LOOM",
    title: "Loom",
    tagline:
      "An AI writing companion that thinks alongside you, capturing ideas, edits, and drafts in one focused space.",
    description:
      "I designed Loom, a focused writing surface where ideas, edits, and drafts coexist without the chat clutter.",
    summary:
      "Loom reframes AI-assisted writing as a calm document instead of a chat thread. The product centers on a single scrollable canvas where suggestions appear as inline annotations, version branches stay visible in the margin, and the model never hijacks the author’s voice. The goal was to help knowledge workers draft faster without the cognitive overhead of prompt engineering.",
    meta: "Design Engineer, 2024",
    role: "Design Engineer",
    year: "2024",
    timeline: "12 weeks",
    liveUrl: "https://example.com",
    status: "live",
    imageRatio: 752 / 497,
    images: [
      {
        src: "https://cdn.dribbble.com/userupload/46128964/file/b92b9d268dd928642ca94bd49e32923a.jpg?resize=752x497&vertical=center",
        alt: "Loom AI writing companion — document canvas",
      },
      {
        src: "https://cdn.dribbble.com/userupload/30310902/file/original-621e7fe47be9d11ee14544456c693bec.png?resize=1024x768&vertical=center",
        alt: "Loom AI writing companion — focused editor layout",
      },
      {
        src: "https://images.unsplash.com/photo-1455390217241-cbecf544fcbf?w=1200&q=80",
        alt: "Loom AI writing companion — writing workspace mood",
      },
    ],
    techStack: [
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "OpenAI API" },
      { name: "Tailwind CSS" },
      { name: "Vercel" },
      { name: "PostgreSQL" },
    ],
    highlights: [
      "Reduced time-to-first-draft by 38% in moderated usability tests",
      "Shipped inline suggestion UI with keyboard-first accept/reject flows",
      "Built streaming response layer with optimistic UI updates",
    ],
    caseStudies: [
      {
        id: "discovery",
        title: "Understanding the writer’s flow",
        summary:
          "Interviews with 14 writers surfaced a shared frustration: context switching between chat, notes, and the final doc.",
        challenge:
          "Most AI writing tools treat conversation as the primary surface. Writers lost thread history, struggled to compare versions, and felt the model’s tone bled into their own.",
        approach:
          "We mapped the full drafting journey—from blank page to publish—and prototyped three layouts. The winning pattern kept the document central and pushed AI actions to the periphery as lightweight chips.",
        outcome:
          "Participants completed a 500-word draft 22% faster in the canvas-first prototype versus a chat-first baseline, with higher reported confidence in the final tone.",
      },
      {
        id: "interaction",
        title: "Designing inline intelligence",
        summary:
          "Suggestions had to feel optional, reversible, and visually distinct from authored text.",
        challenge:
          "Inline AI highlights risked feeling like tracked changes or grammar errors, which increased anxiety during creative writing.",
        approach:
          "We introduced a dual-state suggestion chip: hover reveals diff, accept commits with undo, dismiss fades without layout shift. Motion was tuned to 200ms with reduced-motion fallbacks.",
        outcome:
          "Accept rate on first-pass suggestions rose to 61%, and undo usage stayed under 8%, indicating users trusted but did not over-rely on the model.",
      },
    ],
  },
  {
    id: "atlas",
    slug: "atlas",
    icon: "compass",
    iconLabel: "Atlas Studio",
    title: "Atlas Studio",
    tagline:
      "A two-week brand and product sprint for a creative studio finding its voice in market.",
    description:
      "End to end identity, marketing site, and a small product surface designed to feel quietly confident across every touchpoint.",
    summary:
      "Atlas needed a cohesive brand system and a marketing site that could flex between case studies and hiring without a full re-skin. I led visual identity, component library foundations, and the responsive marketing experience—balancing editorial typography with a product-adjacent dashboard preview for their client portal.",
    meta: "Product & Brand Designer, 2025",
    role: "Product & Brand Designer",
    year: "2025",
    timeline: "2 weeks",
    liveUrl: "https://example.com",
    designUrl: "https://www.figma.com/design/example",
    status: "design-only",
    imageRatio: 1024 / 768,
    images: [
      {
        src: "https://cdn.dribbble.com/userupload/24599416/file/original-1ae5075dcd129aebb16bdbca24b41ac7.png?resize=1024x768&vertical=center",
        alt: "Atlas Studio — brand and marketing site",
      },
      {
        src: "https://cdn.dribbble.com/userupload/43955214/file/original-d4cde1de803e84b97d8892e3444c04b0.png?resize=1024x768&vertical=center",
        alt: "Atlas Studio — product dashboard preview",
      },
      {
        src: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&q=80",
        alt: "Atlas Studio — identity and typography exploration",
      },
    ],
    techStack: [
      { name: "Figma" },
      { name: "Framer" },
      { name: "React" },
      { name: "Sanity CMS" },
      { name: "GSAP" },
    ],
    highlights: [
      "Delivered full brand guidelines and web launch in 14 days",
      "Unified marketing and product UI under one type scale",
      "Increased inbound leads 2.1× post-launch (client reported)",
    ],
    caseStudies: [
      {
        id: "identity",
        title: "Brand system under pressure",
        summary:
          "A compressed timeline meant every token had to earn its place in both print and screen.",
        challenge:
          "The studio had divergent mood boards from stakeholders—some wanted loud maximalism, others Swiss restraint.",
        approach:
          "I proposed a single serif display paired with neutral grotesk body type, one accent ink, and photography rules that favored texture over people. Components were spec’d as Figma variables on day three.",
        outcome:
          "Stakeholders signed off on round two. Development reused 90% of tokens without one-off hex values.",
      },
      {
        id: "site",
        title: "Marketing site as product preview",
        summary:
          "The homepage needed to sell craft while hinting at the logged-in client experience.",
        challenge:
          "Prospects could not differentiate Atlas from generic agency templates; bounce rate on the old site exceeded 58%.",
        approach:
          "We built a scroll narrative: manifesto, selected work, process, then a framed product screenshot with parallax restrained to 8px. Case study cards reused the same border radius and shadow language as the future app.",
        outcome:
          "Average session duration increased 47% in the first month; the team reused the case study module for six client launches.",
      },
    ],
  },
  {
    id: "rhythm",
    slug: "rhythm",
    icon: "line-chart",
    iconLabel: "Rhythm",
    title: "Rhythm",
    tagline: "Calm analytics for indie founders who read metrics on Sunday mornings.",
    description:
      "A weekly digest that turns raw product data into a simple narrative. Built so you can read it on a Sunday with coffee.",
    summary:
      "Rhythm aggregates product analytics into a single weekly email and dashboard chapter—no drill-down maze, no vanity charts. Founders get three questions answered: what grew, what slipped, and what to try next. I owned product design, data visualization language, and the narrative templates that power each digest.",
    meta: "Founder & Designer, 2024",
    role: "Founder & Designer",
    year: "2024",
    timeline: "10 weeks",
    liveUrl: "https://example.com",
    status: "coming-soon",
    imageRatio: 1024 / 768,
    images: [
      {
        src: "https://cdn.dribbble.com/userupload/47357856/file/75841fa59f32f05ca6c5ddf02d08dfe6.png?resize=1024x768&vertical=center",
        alt: "Rhythm — weekly digest dashboard",
      },
      {
        src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80",
        alt: "Rhythm — analytics charts overview",
      },
      {
        src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
        alt: "Rhythm — metrics narrative layout",
      },
    ],
    techStack: [
      { name: "React" },
      { name: "Node.js" },
      { name: "Mixpanel API" },
      { name: "Stripe" },
      { name: "Resend" },
      { name: "Recharts" },
    ],
    highlights: [
      "68% weekly open rate across beta cohort",
      "Cut chart count per digest from 12 to 4 without losing comprehension",
      "Shipped Stripe billing and onboarding in one sprint",
    ],
    caseStudies: [
      {
        id: "narrative",
        title: "Metrics as story, not spreadsheet",
        summary:
          "Founders ignored dashboards because every tool assumed analyst literacy.",
        challenge:
          "Users exported CSVs to Notion anyway; the product felt like a prettier Mixpanel.",
        approach:
          "Each metric block follows headline → one chart → plain-language insight → suggested experiment. Color encodes direction (up/down) only, never category rainbows.",
        outcome:
          "Qualitative interviews showed founders could retell their week’s performance without opening secondary tools.",
      },
    ],
  },
  {
    id: "groove",
    slug: "groove",
    icon: "wand",
    iconLabel: "Groove",
    title: "Groove",
    tagline:
      "Reimagining lesson booking for a music school serving thousands of students.",
    description:
      "I led a redesign of the lesson booking experience, cutting drop off in half and making the schedule feel like a calendar people actually want to open.",
    summary:
      "Groove’s legacy booking flow buried availability behind five screens and a payment wall. Parents abandoned on mobile; instructors double-booked rooms. The redesign prioritizes week-at-a-glance scheduling, instructor fit, and transparent pricing—while respecting the school’s complex recital blackout rules in the backend.",
    meta: "Lead Designer, 2023",
    role: "Lead Designer",
    year: "2023",
    timeline: "16 weeks",
    liveUrl: "https://example.com",
    status: "live",
    imageRatio: 1024 / 768,
    images: [
      {
        src: "https://cdn.dribbble.com/userupload/43955214/file/original-d4cde1de803e84b97d8892e3444c04b0.png?resize=1024x768&vertical=center",
        alt: "Groove — lesson booking calendar",
      },
      {
        src: "https://cdn.dribbble.com/userupload/16560717/file/original-c6f745d50302d66609bfe080f99f5396.png?resize=1024x768&vertical=center",
        alt: "Groove — mobile schedule picker",
      },
      {
        src: "https://images.unsplash.com/photo-1514320291840-7559a9c1b12d?w=1200&q=80",
        alt: "Groove — music school booking flow",
      },
    ],
    techStack: [
      { name: "Figma" },
      { name: "React Native" },
      { name: "Ruby on Rails" },
      { name: "Stripe" },
      { name: "Amplitude" },
    ],
    highlights: [
      "Booking completion up 52% on mobile",
      "Support tickets for scheduling down 34%",
      "Launched instructor preference matching v1",
    ],
    caseStudies: [
      {
        id: "booking",
        title: "From form wizard to calendar-first",
        summary:
          "The old flow optimized for admin data entry, not parent decision-making.",
        challenge:
          "Drop-off spiked at instrument selection because users could not see open slots until step four.",
        approach:
          "We inverted the order: pick a week, see instructors with openings, then filter by instrument. A sticky summary bar shows price and policy before checkout.",
        outcome:
          "Mobile completion rate doubled; average time-to-book fell from 6.2 to 2.8 minutes.",
      },
      {
        id: "trust",
        title: "Pricing and policies in plain sight",
        summary:
          "Hidden fees generated refund requests and negative reviews.",
        challenge:
          "Parents discovered material fees only at payment, eroding trust.",
        approach:
          "All-in pricing, cancellation policy, and makeup lesson rules sit in a collapsible panel beside the confirm button—never behind a modal chain.",
        outcome:
          "Refund-related tickets dropped 41% quarter over quarter.",
      },
    ],
  },
  {
    id: "fieldnote",
    slug: "fieldnote",
    icon: "layers",
    iconLabel: "Fieldnote",
    title: "Fieldnote",
    tagline:
      "A pocket-sized research tool for design teams getting out of the docs and into the field.",
    description:
      "Capture quotes, tag patterns, and synthesize themes in one place. The interface stays out of the way so the thinking can happen.",
    summary:
      "Fieldnote is a mobile-first research capture app: record audio, snap photos, highlight quotes, and tag observations in the moment. Synthesis mode clusters tags into themes with lightweight affinity grouping—no enterprise UX weight. Built for small design teams who cannot justify Dovetail licenses but still need rigor.",
    meta: "Design Engineer, 2024",
    role: "Design Engineer",
    year: "2024",
    timeline: "14 weeks",
    liveUrl: "https://example.com",
    status: "building",
    imageRatio: 1024 / 768,
    images: [
      {
        src: "https://cdn.dribbble.com/userupload/30310902/file/original-621e7fe47be9d11ee14544456c693bec.png?resize=1024x768&vertical=center",
        alt: "Fieldnote — research capture screen",
      },
      {
        src: "https://cdn.dribbble.com/userupload/46128964/file/b92b9d268dd928642ca94bd49e32923a.jpg?resize=752x497&vertical=center",
        alt: "Fieldnote — synthesis and tagging",
      },
      {
        src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=80",
        alt: "Fieldnote — field research session",
      },
    ],
    techStack: [
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "Supabase" },
      { name: "Whisper API" },
      { name: "Tailwind CSS" },
      { name: "PWA" },
    ],
    highlights: [
      "Offline capture with sync on reconnect",
      "Sub-200ms tag application on mid-tier Android",
      "Exported synthesis boards to FigJam via plugin",
    ],
    caseStudies: [
      {
        id: "capture",
        title: "Speed in the field beats features in the lab",
        summary:
          "Researchers skipped the previous tool because logging one quote took twelve taps.",
        challenge:
          "Context switching to a laptop during interviews broke rapport.",
        approach:
          "One-thumb tagging: hold to record, release to auto-transcribe, swipe to tag sentiment. The capture screen stays fullscreen with no chrome.",
        outcome:
          "Average capture time fell from 45s to 11s in timed tasks with practicing researchers.",
      },
    ],
  },
  {
    id: "talkback",
    slug: "talkback",
    icon: "bot",
    iconLabel: "Talkback",
    title: "Talkback",
    tagline:
      "A friendlier interface for talking to language models without terminal vibes.",
    description:
      "An exploration of how AI chat could feel less like a terminal and more like a conversation with a curious friend.",
    summary:
      "Talkback is an interaction design study in humanizing LLM chat: softer typography, conversational pacing with typing indicators that reflect actual token stream speed, and memory chips that show what the model remembers without scary “data collection” language. It is an independent exploration—not production scale—but informed patterns we reused in later client work.",
    meta: "Independent Project, 2025",
    role: "Independent Project",
    year: "2025",
    timeline: "6 weeks",
    liveUrl: "https://example.com",
    status: "coming-soon",
    imageRatio: 1024 / 768,
    images: [
      {
        src: "https://cdn.dribbble.com/userupload/16560717/file/original-c6f745d50302d66609bfe080f99f5396.png?resize=1024x768&vertical=center",
        alt: "Talkback — conversational chat UI",
      },
      {
        src: "https://cdn.dribbble.com/userupload/47357856/file/75841fa59f32f05ca6c5ddf02d08dfe6.png?resize=1024x768&vertical=center",
        alt: "Talkback — memory chips and persona tones",
      },
      {
        src: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80",
        alt: "Talkback — AI assistant interface exploration",
      },
    ],
    techStack: [
      { name: "React" },
      { name: "Vite" },
      { name: "Anthropic API" },
      { name: "Motion" },
      { name: "CSS Modules" },
    ],
    highlights: [
      "Explored 4 persona tones with consistent component kit",
      "Published open UI kit used by 200+ designers on GitHub",
      "Featured in local design meetup show-and-tell",
    ],
    caseStudies: [
      {
        id: "tone",
        title: "Persona without performance",
        summary:
          "Users wanted warmth but distrusted cutesy assistants for work tasks.",
        challenge:
          "Playful copy read as unprofessional; neutral copy felt cold.",
        approach:
          "We defined a “considerate peer” voice: short sentences, no exclamation spam, explicit uncertainty when confidence is low. Visual design uses rounded cards but monospace for code blocks only.",
        outcome:
          "Survey scores for trust and delight both improved versus a baseline ChatGPT skin in A/B prototype tests.",
      },
    ],
  },
];
