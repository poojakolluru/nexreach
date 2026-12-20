
import ServiceDetailPage from "./ServiceDetailPage";

const data = {
  accent: "#e6a94c",
  heroImage: "images/business-hero.jpg",
  eyebrow: "BUSINESS VISUAL PRODUCTION",
  title: "Your Business.",
  highlight: "Your Story.",
  description:
    "We create professional business visuals that showcase your brand identity, people, products, and services.",
  bottomText: "Make your brand story impossible to ignore.",
  number: "03",
  videos: [
    { title: "Business Video 1", src: "videos/business.mp4" },
    { title: "Business Video 2", src: "videos/business2.mp4" },
    { title: "Business Video 3", src: "videos/business3.mp4" },
    { title: "Business Video 4", src: "videos/business4.mp4" },
  ],
};

export default function BusinessShoots() {
  return <ServiceDetailPage data={data} />;
}
