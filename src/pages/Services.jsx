
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Film,
  Camera,
  Palette,
  Stethoscope,
  Building2,
  Clapperboard,
  Image as ImageIcon,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./Services.css";

// Add your images inside public/images/
// Add your videos inside public/videos/

const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

const services = [
  {
    title: "Wedding Films",
    slug: "wedding-films",
    icon: Film,
    eyebrow: "WEDDING CINEMATOGRAPHY",
    heading: "Every Love Story",
    highlight: "Deserves a Film.",
    description:
      "We capture the emotions, details, and unforgettable moments of your special day through cinematic storytelling.",
    bottomText: "Turning your special moments into timeless memories.",
    heroImage: "images/wedding.png",
    videos: [
      { title: "Wedding Film 1", src: "videos/Danvinci.mp4" },
       { title: "Wedding Film 2", src: "videos/aftereffects.mp4" },
      // { title: "Wedding Film 3", src: "videos/wedding-film-3.mp4" },
      // { title: "Wedding Film 4", src: "videos/wedding-film-4.mp4" },
    ],
  },
  {
    title: "Hospital Shoots",
    slug: "hospital-shoots",
    icon: Stethoscope,
    eyebrow: "HEALTHCARE VISUAL STORIES",
    heading: "Stories That",
    highlight: "Build Trust.",
    description:
      "We create professional healthcare videos that highlight your people, facilities, services, and patient-focused care.",
    bottomText: "Communicating care through meaningful visuals.",
    heroImage: "images/hospital.png",
    videos: [
      { title: "Hospital Video 1", src: "videos/hospital-ads.mp4" },
      { title: "Hospital Video 2", src: "videos/conceptshoot.mp4" },
      // { title: "Hospital Video 3", src: "videos/hospital-video-3.mp4" },
      // { title: "Hospital Video 4", src: "videos/hospital-video-4.mp4" },
    ],
  },
  {
    title: "Business Shoots",
    slug: "business-shoots",
    icon: Building2,
    eyebrow: "BRAND & BUSINESS FILMS",
    heading: "Make Your Brand",
    highlight: "Stand Out.",
    description:
      "From brand films to promotional shoots, we help businesses communicate their identity and connect with their audience.",
    bottomText: "Creating visuals that move businesses forward.",
    heroImage: "images/graphic1.jpeg",
    videos: [
      { title: "Business Video 1", src: "videos/business.mp4" },
      { title: "Business Video 2", src: "videos/business2.mp4" },
      // { title: "Business Video 3", src: "videos/business-video-3.mp4" },
      // { title: "Business Video 4", src: "videos/business-video-4.mp4" },
    ],
  },
  {
    title: "Video Editing",
    slug: "video-editing",
    icon: Camera,
    eyebrow: "POST-PRODUCTION",
    heading: "Raw Footage.",
    highlight: "Remarkable Stories.",
    description:
      "We transform raw footage into polished, engaging videos with thoughtful editing, sound, transitions, and visual effects.",
    bottomText: "Shaping every frame into a compelling story.",
    heroImage: "images/video-editing.png",
    videos: [
      { title: "Editing Sample 1", src: "videos/conceptshoot.mp4" },
      { title: "Editing Sample 2", src: "videos/creative.mp4" },
      { title: "Editing Sample 3", src: "videos/videoediting.mp4" },
      { title: "Editing Sample 4", src: "videos/premiere.mp4" },
    ],
  },
  {
    title: "Graphic Design",
    slug: "graphic-design",
    icon: Palette,
    eyebrow: "VISUAL BRAND IDENTITY",
    heading: "Designs That",
    highlight: "Speak Your Brand.",
    description:
      "We design creative brand identities and visual assets that communicate your message with clarity and consistency.",
    bottomText: "Building memorable brands through creative design.",
    heroImage: "images/graphic1.jpeg",
    videos: [],
  },
];

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeService = services[activeIndex] || services[0];
  const videos = Array.isArray(activeService.videos)
    ? activeService.videos
    : [];

  return (
    <main className="services-page">
      {/* MAIN SERVICES HERO */}
      
{/* MAIN SERVICES HERO */}

{/* SERVICES HERO */}
<section className="services-hero">
  <video
  className="services-hero-bg-video"
  autoPlay
  muted
  loop
  playsInline
>
  <source src={asset("videos/videoediting.mp4")} type="video/mp4" />
</video>
<div className="services-hero-overlay"></div>
  <motion.div
    className="services-hero-content"
    initial={{ opacity: 0, y: 45 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
  >
    <span className="services-eyebrow">
      <Clapperboard size={16} />
      WHAT WE DO
    </span>

    <h1 className="services-main-title">
      Creative
      <br />
      <span>Services.</span>
    </h1>

    <p>
      We turn ideas into powerful visual experiences through
      creativity, storytelling, and strategy.
    </p>

    <Link to="/contact" className="services-hero-button">
      Start a Project
      <ArrowUpRight size={19} />
    </Link>

    {/* <div className="services-hero-stats">
      <div>
        <strong>01</strong>
        <span>Creative Vision</span>
      </div>
      <div>
        <strong>02</strong>
        <span>Visual Stories</span>
      </div>
      <div>
        <strong>03</strong>
        <span>Brand Impact</span>
      </div>
    </div> */}
  </motion.div>

  {/* RIGHT SIDE LOGO ANIMATION */}
  <motion.div
    className="services-hero-art"
    animate={{ y: [0, -14, 0], rotate: [0, 2, 0] }}
    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
  >
    <div className="services-art-ring services-ring-one" />
    <div className="services-art-ring services-ring-two" />

    <div className="services-art-center">
      <img
        src={asset("images/logo.png")}
        alt="NexReach Logo"
        className="services-hero-logo"
      />
      <small>CREATE · CAPTURE · INSPIRE</small>
    </div>

    <div className="services-floating-icon services-icon-camera">
      <Camera size={25} />
    </div>

    <div className="services-floating-icon services-icon-image">
      <ImageIcon size={25} />
    </div>

    <div className="services-floating-icon services-icon-sparkles">
      <Sparkles size={25} />
    </div>
  </motion.div>
</section>



      {/* INTERACTIVE SERVICES SECTION */}
      <section className="service-hub">
        <div className="service-hub-heading">
          <span>OUR EXPERTISE</span>
          <h2>
            Explore Our <span>Services</span>
          </h2>
          <p>
            Choose a service to explore our work and creative approach.
          </p>
        </div>

        <div className="service-hub-layout">
          {/* SIDEBAR */}
          <aside className="service-hub-sidebar">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isActive = activeIndex === index;

              return (
                <button
                  type="button"
                  key={service.slug}
                  className={`service-hub-link ${
                    isActive ? "active" : ""
                  }`}
                  onClick={() => setActiveIndex(index)}
                  aria-pressed={isActive}
                >
                  <span className="service-hub-link-icon">
                    <Icon size={19} />
                  </span>

                  <span className="service-hub-link-title">
                    {service.title}
                  </span>

                  <ArrowUpRight
                    className="service-hub-link-arrow"
                    size={17}
                  />
                </button>
              );
            })}
          </aside>

          {/* SELECTED SERVICE CONTENT */}
          <div className="service-hub-content">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.slug}
                className="service-hub-detail"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
              >
                {/* SERVICE HERO */}
                <section
                  className="hub-hero"
                  style={{
                    backgroundImage: `
                      linear-gradient(
                        90deg,
                        rgba(10, 12, 17, 0.96),
                        rgba(10, 12, 17, 0.62)
                      ),
                      url("${asset(activeService.heroImage)}")
                    `,
                  }}
                >
                  <div className="hub-hero-copy">
                    <span className="hub-eyebrow">
                      {activeService.eyebrow}
                    </span>

                    <h2>
                      {activeService.heading}
                      <br />
                      <span>{activeService.highlight}</span>
                    </h2>

                    <p>{activeService.description}</p>

                    <Link to="/contact" className="hub-button">
                      Discuss Your Project
                      <ArrowUpRight size={18} />
                    </Link>
                  </div>

                  <div className="hub-hero-footer">
                    <span>
                      {String(activeIndex + 1).padStart(2, "0")}
                    </span>
                    <p>{activeService.bottomText}</p>
                  </div>
                </section>

                {/* SERVICE VIDEOS */}
                {videos.length > 0 && (
                  <div className="hub-video-grid">
                    {videos.map((video, index) => (
                      <div
                        className="hub-video-card"
                        key={video.src || index}
                      >
                        <video
                          src={asset(video.src)}
                          controls
                          preload="metadata"
                          playsInline
                        >
                          Your browser does not support video playback.
                        </video>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </main>
  );
}
