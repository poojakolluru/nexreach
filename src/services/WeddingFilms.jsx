
import ServiceDetailPage from "./ServiceDetailPage";

const data = {
  accent: "#e6a94c",
  heroImage: "images/wedding-hero.jpg",
  eyebrow: "CINEMATIC WEDDING STORIES",
  title: "Your Moments.",
  highlight: "Our Cinematic Magic.",
  description: "We capture the emotions, details, and unforgettable moments of your wedding through cinematic storytelling.",
  bottomText: "Every love story deserves to be remembered.",
  number: "01",
  introTitle: "More than a wedding",
  introHighlight: " video.",
  introDescription: "We create emotional wedding films that bring your special day back to life. From candid moments to beautiful celebrations, every frame tells a story.",
  workDescription: "A glimpse into our cinematic storytelling.",
  videos: [
    { title: "Wedding Film", src: "videos/wedding-film.mp4", poster: "images/wedding-poster.jpg" }
  ],
  offerDescription: "Thoughtfully crafted wedding films designed around your special moments.",
  offerings: [
    "Wedding cinematography",
    "Pre-wedding shoots",
    "Candid photography",
    "Highlight films",
    "Wedding teaser videos",
    "Professional video editing"
  ],
  process: [
    { title: "Understand", description: "We understand your story, preferences, and wedding plans." },
    { title: "Capture", description: "We capture the important moments and emotions." },
    { title: "Create", description: "We edit and craft your cinematic wedding film." },
    { title: "Deliver", description: "We deliver a memorable film to cherish forever." }
  ],
  ctaEyebrow: "YOUR STORY STARTS HERE",
  ctaTitle: "Let's capture",
  ctaHighlight: "your forever.",
  ctaDescription: "Make your wedding memories last beyond the day."
};

export default function WeddingFilms() {
  return <ServiceDetailPage data={data} />;
}
