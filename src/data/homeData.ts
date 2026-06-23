export type VisualImage = {
  src: string;
  alt: string;
};

export type Service = {
  title: string;
  copy: string;
  visualImages?: VisualImage[];
};

export type HumanAiItem = Service & {
  iconSrc?: string;
};

export type ProcessRow = Service & {
  number: string;
};

export type Industry = {
  iconSrc: string;
  label: string;
};

export type ImageStackVisual = {
  type: "image-stack";
  images: VisualImage[];
};

export type WorkVisualSequence = {
  type: "monitor-sequence";
  monitorSrc: string;
  screens: Array<{
    src: string;
    alt: string;
  }>;
};

export type WorkItem = {
  title: string;
  meta: string;
  span?: "full";
  visual?: WorkVisualSequence | ImageStackVisual;
};

const figmaAsset = (name: string) => `/assets/figma-home/${name}`;
const unsplashImage = (id: string, width: number, height: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&h=${height}&q=82`;

export const heroVisualImages: VisualImage[] = [
  { src: unsplashImage("photo-1497366754035-f200968a6e72", 1340, 752), alt: "Cinematic design studio workspace" },
  { src: unsplashImage("photo-1518005020951-eccb494ad742", 1340, 752), alt: "Architectural light and geometry" },
  { src: unsplashImage("photo-1556761175-b413da4baf72", 1340, 752), alt: "Team reviewing digital product work" }
];

export const processVisualImages: VisualImage[] = [
  { src: unsplashImage("photo-1552664730-d307ca884978", 1072, 1072), alt: "Understand - strategy workshop in progress" },
  { src: unsplashImage("photo-1517245386807-bb43f82c33c4", 1072, 1072), alt: "Shape - collaborative planning session" },
  { src: unsplashImage("photo-1497366754035-f200968a6e72", 1072, 1072), alt: "Build - focused studio workspace" },
  { src: unsplashImage("photo-1460925895917-afdab827c52f", 1072, 1072), alt: "Improve - analytics and optimisation review" }
];

export const services: Service[] = [
  {
    title: "Branding",
    copy: "We build brands that do more than exist -\nthey captivate, endure, and lead.",
    visualImages: [
      { src: figmaAsset("branding-1.jpg"), alt: "Biodiversity branding showcase" },
      { src: figmaAsset("branding-2.jpg"), alt: "Integritty brand system materials" },
      { src: figmaAsset("branding-3.jpg"), alt: "Farm to Plate brand poster mockup" }
    ]
  },
  {
    title: "Rebranding",
    copy: "Every great brand needs to evolve.\nLet's make sure yours evolves on purpose.",
    visualImages: [
      { src: unsplashImage("photo-1486406146926-c627a92ad1ab", 1072, 1072), alt: "Modern business tower at dusk" },
      { src: unsplashImage("photo-1497366811353-6870744d04b2", 1072, 1072), alt: "Refined office environment" },
      { src: unsplashImage("photo-1500530855697-b586d89ba3ee", 1072, 1072), alt: "Brand renewal landscape" }
    ]
  },
  {
    title: "UX + UI Design",
    copy: "Research-led. Rigorously tested.\nDesigned to be felt, not just seen.",
    visualImages: [
      { src: unsplashImage("photo-1516321318423-f06f85e504b3", 1072, 1072), alt: "Digital product interface on a laptop" },
      { src: unsplashImage("photo-1551434678-e076c223a692", 1072, 1072), alt: "Product design team working" },
      { src: unsplashImage("photo-1556761175-b413da4baf72", 1072, 1072), alt: "User experience planning session" }
    ]
  },
  {
    title: "Website Design + Development",
    copy: "Craft an accessible web presence that\nconnects deeply and turns browsers into believers.",
    visualImages: [
      { src: unsplashImage("photo-1498050108023-c5249f4df085", 1072, 1072), alt: "Development workspace with code" },
      { src: unsplashImage("photo-1460925895917-afdab827c52f", 1072, 1072), alt: "Website analytics on laptop" },
      { src: unsplashImage("photo-1515879218367-8466d910aaa4", 1072, 1072), alt: "Developer building a web interface" }
    ]
  },
  {
    title: "AI Product + Software Design",
    copy: "Designing for AI is a new discipline.\nMost teams are improvising. We're not.",
    visualImages: [
      { src: unsplashImage("photo-1518770660439-4636190af475", 1072, 1072), alt: "AI hardware circuitry detail" },
      { src: unsplashImage("photo-1485827404703-89b55fcc595e", 1072, 1072), alt: "Robotic technology workspace" },
      { src: unsplashImage("photo-1558494949-ef010cbdcc31", 1072, 1072), alt: "Data infrastructure lights" }
    ]
  },
  {
    title: "Design Systems + Frameworks",
    copy: "Scale without chaos. Build once, build right,\nand never start from scratch again.",
    visualImages: [
      { src: unsplashImage("photo-1518005020951-eccb494ad742", 1072, 1072), alt: "Systematic geometric structure" },
      { src: unsplashImage("photo-1497366754035-f200968a6e72", 1072, 1072), alt: "Organized design workspace" },
      { src: unsplashImage("photo-1451187580459-43490279c0fa", 1072, 1072), alt: "Global network system visualization" }
    ]
  },
  {
    title: "Content + Marketing Design",
    copy: "Fuel your growth with creative that earns attention\nand demands action.",
    visualImages: [
      { src: unsplashImage("photo-1492724441997-5dc865305da7", 1072, 1072), alt: "Cinematic production monitor setup" },
      { src: unsplashImage("photo-1516321497487-e288fb19713f", 1072, 1072), alt: "Creative content workspace" },
      { src: unsplashImage("photo-1519389950473-47ba0277781c", 1072, 1072), alt: "Marketing team collaboration" }
    ]
  },
  {
    title: "Presentation Design",
    copy: "Your ideas deserve a stage worthy of them.\nWe build that stage.",
    visualImages: [
      { src: figmaAsset("presentation-design-ppt-1.jpg"), alt: "Presentation design template features" },
      { src: figmaAsset("presentation-design-ppt-2.jpg"), alt: "Presentation design technology slide" },
      { src: figmaAsset("presentation-design-ppt-3.jpg"), alt: "Presentation design timeline and charts" }
    ]
  }
];

export const humanAiItems: HumanAiItem[] = [
  {
    title: "We design AI products.",
    copy: "We have deep experience designing AI-native applications — agentic interfaces, LLM-powered tools, intelligent dashboards. We understand what AI can and cannot do at a product level, not just a conceptual one."
  },
  {
    title: "We use AI intelligently.",
    copy: "We use AI tools in our practice where they genuinely accelerate quality work. We never use them as a substitute for human thinking, human empathy, or the irreducible craft of design."
  },
  {
    title: "We put the human back in the loop.",
    copy: "In a world where AI is everywhere, the studios that will matter are those that restore what automation strips out: warmth, character, intention, and the quiet confidence of something made by people who cared."
  },
  {
    title: "We create economic value by doing so.",
    copy: "Human-centred design isn't a soft ideal — it drives hard outcomes. Higher conversion, stronger retention, deeper loyalty, faster trust. The ROI of great design is real, and we are fluent in making that case."
  }
];

export const processRows: ProcessRow[] = [
  {
    number: "01",
    title: "Understand",
    copy: "Clarity on the business, audience, goals, and opportunity."
  },
  {
    number: "02",
    title: "Shape",
    copy: "Strategy, content, journeys, and design direction built into a clear plan."
  },
  {
    number: "03",
    title: "Build",
    copy: "Products, websites, presentations, and communication brought to life with design."
  },
  {
    number: "04",
    title: "Improve",
    copy: "Refinement, optimisation, and support to keep the experience moving forward."
  }
];

export const industries: Industry[] = [
  { iconSrc: figmaAsset("icon-ai.svg"), label: "Artificial Intelligence" },
  { iconSrc: figmaAsset("icon-retail.svg"), label: "Retail & Distribution" },
  { iconSrc: figmaAsset("icon-banking.svg"), label: "Banking & Finance" },
  { iconSrc: figmaAsset("icon-shipping.svg"), label: "Shipping and Mailing" },
  { iconSrc: figmaAsset("icon-food.svg"), label: "Food & Beverage" },
  { iconSrc: figmaAsset("icon-sustainability.svg"), label: "Sustainability" }
];

export const workItems: WorkItem[] = [
  {
    title: "AI Banking",
    meta: "Diebold Nixdorf - Banking",
    span: "full",
    visual: {
      type: "image-stack",
      images: [
        { src: unsplashImage("photo-1563013544-824ae1b704d3", 2304, 1072), alt: "Cinematic banking technology terminal" },
        { src: unsplashImage("photo-1554224155-6726b3ff858f", 2304, 1072), alt: "Financial dashboard review" },
        { src: unsplashImage("photo-1559526324-593bc073d938", 2304, 1072), alt: "Secure finance workflow" }
      ]
    }
  },
  {
    title: "A trustworthy security system",
    meta: "Prometric - Education",
    visual: {
      type: "image-stack",
      images: [
        { src: unsplashImage("photo-1550751827-4bd374c3f58b", 1072, 1072), alt: "Security operations screens" },
        { src: unsplashImage("photo-1516321318423-f06f85e504b3", 1072, 1072), alt: "Secure digital verification interface" },
        { src: unsplashImage("photo-1504384308090-c894fdcc538d", 1072, 1072), alt: "Technology control room" }
      ]
    }
  },
  {
    title: "Modern e-commerce platform",
    meta: "WareIQ - Logistics",
    visual: {
      type: "image-stack",
      images: [
        { src: figmaAsset("wareiq/wareiq-screen-1.jpg"), alt: "WareIQ dashboard with tracking modal" },
        { src: figmaAsset("wareiq/wareiq-screen-2.jpg"), alt: "WareIQ dashboard overview" },
        { src: figmaAsset("wareiq/wareiq-screen-4.png"), alt: "WareIQ warehouse location analytics" }
      ]
    }
  },
  {
    title: "AI that knows your business",
    meta: "SymphonyAI - Retail & CPG",
    span: "full",
    visual: {
      type: "image-stack",
      images: [
        { src: unsplashImage("photo-1551288049-bebda4e38f71", 2304, 1072), alt: "Retail analytics dashboard" },
        { src: unsplashImage("photo-1460925895917-afdab827c52f", 2304, 1072), alt: "Business intelligence charts" },
        { src: unsplashImage("photo-1556761175-b413da4baf72", 2304, 1072), alt: "AI strategy collaboration" }
      ]
    }
  },
  {
    title: "Blockchain investment",
    meta: "Safebay - Blockchain",
    visual: {
      type: "image-stack",
      images: [
        { src: unsplashImage("photo-1620712943543-bcc4688e7485", 1072, 1072), alt: "Abstract blockchain technology" },
        { src: unsplashImage("photo-1640161704729-cbe966a08476", 1072, 1072), alt: "Crypto investment workstation" },
        { src: unsplashImage("photo-1639322537228-f710d846310a", 1072, 1072), alt: "Blockchain network visualization" }
      ]
    }
  },
  {
    title: "One stop health needs",
    meta: "Lybrate - Healthcare",
    visual: {
      type: "image-stack",
      images: [
        { src: unsplashImage("photo-1576091160550-2173dba999ef", 1072, 1072), alt: "Healthcare product interface" },
        { src: unsplashImage("photo-1581093588401-fbb62a02f120", 1072, 1072), alt: "Medical technology environment" },
        { src: unsplashImage("photo-1505751172876-fa1923c5c528", 1072, 1072), alt: "Healthcare consultation room" }
      ]
    }
  }
];

export const humanIntroItems: HumanAiItem[] = [
  {
    iconSrc: figmaAsset("icon-guided-humans.svg"),
    title: "Guided by Humans.",
    copy: "We lead with research, strategy, creativity, and craft — making sure every decision is shaped by people, not just tools."
  },
  {
    iconSrc: figmaAsset("icon-powered-ai.svg"),
    title: "Powered by AI.",
    copy: "AI supports our process across research, content, design systems, prototypes, and execution faster without losing clarity."
  }
];
