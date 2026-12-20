
import ServiceDetailPage from "./ServiceDetailPage";

const data = {
  accent: "#a78bfa",
  heroImage: "images/video-editing-hero.jpg",
  eyebrow: "CREATIVE VIDEO EDITING",
  title: "Raw Footage.",
  highlight: "Remarkable Stories.",
  description: "We transform raw footage into engaging videos with creative editing, smooth transitions, and impactful storytelling.",
  bottomText: "Every second matters. Every frame tells a story.",
  number: "04",
  introTitle: "Make every frame",
  introHighlight: " count.",
  introDescription: "Our editing approach combines storytelling, pacing, sound, and visuals to create videos that capture attention and communicate your message.",
  workDescription: "Explore our video editing and content production work.",
  videos: [
    { title: "Video Editing Showcase", src: "videos/videoediting.mp4" },
    { title: "Reels and Short-form Content", src: "videos/reels.mp4" }
  ],
  offerDescription: "Editing solutions for brands, creators, and businesses.",
  offerings: [
    "Professional video editing",
    "Instagram reels",
    "YouTube video editing",
    "Promotional videos",
    "Color correction and grading",
    "Motion graphics"
  ],
  process: [
    { title: "Collect", description: "We receive and review your raw footage." },
    { title: "Edit", description: "We arrange footage into a compelling story." },
    { title: "Enhance", description: "We add sound, effects, and color grading." },
    { title: "Export", description: "We deliver the final video in the required format." }
  ],
  ctaEyebrow: "LET'S CREATE",
  ctaTitle: "Turn your footage",
  ctaHighlight: "into a story.",
  ctaDescription: "Bring your ideas to life with professional video editing."
};

export default function VideoEditing() {
  return <ServiceDetailPage data={data} />;
}
