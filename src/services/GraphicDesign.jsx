
import ServiceDetailPage from "./ServiceDetailPage";

const data = {
  accent: "#f28b67",
  heroImage: "images/graphic-design-hero.jpg",
  eyebrow: "GRAPHIC DESIGN & BRANDING",
  title: "Ideas Into",
  highlight: "Visual Identity.",
  description: "Creative graphic design that gives your brand a consistent, recognizable, and memorable visual identity.",
  bottomText: "Design that communicates before words do.",
  number: "05",
  introTitle: "Design with",
  introHighlight: " purpose.",
  introDescription: "We create visual assets that communicate your brand message clearly and help your business stand out across digital platforms.",
  workDescription: "Creative design solutions for modern brands.",
  videos: [],
  offerDescription: "Design services that support your brand identity and marketing.",
  offerings: [
    "Logo design",
    "Brand identity design",
    "Social media creatives",
    "Marketing posters",
    "Brochures and flyers",
    "Digital advertisements"
  ],
  process: [
    { title: "Understand", description: "We learn about your brand and design requirements." },
    { title: "Explore", description: "We develop creative concepts and visual directions." },
    { title: "Design", description: "We create designs aligned with your brand." },
    { title: "Deliver", description: "We provide final assets ready for use." }
  ],
  ctaEyebrow: "MAKE YOUR BRAND STAND OUT",
  ctaTitle: "Let's design",
  ctaHighlight: "your identity.",
  ctaDescription: "Create a visual identity your audience remembers."
};

export default function GraphicDesign() {
  return <ServiceDetailPage data={data} />;
}
