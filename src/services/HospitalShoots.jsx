
import ServiceDetailPage from "./ServiceDetailPage";

const data = {
  accent: "#53b9d9",
  heroImage: "images/hospital-hero.jpg",
  eyebrow: "HEALTHCARE VISUAL PRODUCTION",
  title: "Care That",
  highlight: "Connects.",
  description: "Professional healthcare photography and video production that communicates trust, care, and credibility.",
  bottomText: "Helping healthcare brands build trust through visuals.",
  number: "02",
  introTitle: "Communicate care",
  introHighlight: " visually.",
  introDescription: "We help hospitals and healthcare organizations showcase their facilities, medical teams, services, and patient-focused environment.",
  workDescription: "Professional visual content for healthcare brands.",
  videos: [
    { title: "Hospital Promotional Film", src: "videos/hospital-ads.mp4" }
  ],
  offerDescription: "Visual production services designed for hospitals and healthcare providers.",
  offerings: [
    "Hospital promotional videos",
    "Doctor profile videos",
    "Facility photography",
    "Healthcare awareness videos",
    "Patient testimonial videos",
    "Social media content"
  ],
  process: [
    { title: "Plan", description: "Understand your hospital, services, and communication goals." },
    { title: "Shoot", description: "Capture facilities, doctors, and healthcare experiences." },
    { title: "Edit", description: "Create polished and professional visual content." },
    { title: "Deliver", description: "Prepare content for your digital platforms." }
  ],
  ctaEyebrow: "LET'S BUILD TRUST",
  ctaTitle: "Showcase your",
  ctaHighlight: "care and expertise.",
  ctaDescription: "Let's create professional visuals for your healthcare brand."
};

export default function HospitalShoots() {
  return <ServiceDetailPage data={data} />;
}
