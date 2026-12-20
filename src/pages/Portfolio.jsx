
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  X,
  ArrowUpRight,
  Clapperboard,
  Image as ImageIcon,
  Camera,
  Palette,
} from "lucide-react";
import "./Portfolio.css";

const categories = [
  "All Projects",
  "Hospital Ads",
  "Wedding Videos",
  "Business Ads",
  "Poster Design",
  "Invitation Design",
  "Graphic Design",
  "Video Editing",
  "Reels & Shorts",
  "Photography",
  "Concept Shoots",
  "Social Media Content",
];

const projects = [
  {
    id: 1,
    title: "Healthcare Brand Film",
    category: "Hospital Ads",
    type: "video",
    src: "videos/hospital-ads.mp4",
    description: "Professional hospital promotional video.",
  },
  {
    id: 2,
    title: "Wedding Cinematic Film",
    category: "Wedding Videos",
    type: "video",
    src: "videos/Davinci.mp4",
    description: "A cinematic storytelling experience.",
  },
  {
    id: 3,
    title: "Business Promotional Ad",
    category: "Business Ads",
    type: "video",
    src: "videos/business.mp4",
    description: "Creative advertising for business growth.",
  },
  {
    id: 4,
    title: "Promotional Poster",
    category: "Poster Design",
    type: "image",
    src: "images/graphic1.jpeg",
    description: "Eye-catching promotional poster design.",
  },
  // {
  //   id: 5,
  //   title: "Wedding Invitation",
  //   category: "Invitation Design",
  //   type: "image",
  //   src: "#",
  //   description: "Elegant wedding invitation design.",
  // },
  {
    id: 6,
    title: "Brand Identity Design",
    category: "Graphic Design",
    type: "image",
    src: "images/branding.heic",
    description: "Creative visual identity for a brand.",
  },
  {
    id: 7,
    title: "Cinematic Video Edit",
    category: "Video Editing",
    type: "video",
    src: "videos/premiere.mp4",
    description: "Professional cinematic editing and color grading.",
  },
  {
    id: 8,
    title: "Instagram Reel",
    category: "Reels & Shorts",
    type: "video",
    src: "/videos/reels.mp4",
    description: "Engaging short-form video content.",
  },
  // {
  //   id: 9,
  //   title: "Product Photography",
  //   category: "Photography",
  //   type: "image",
  //   src: "/portfolio/posters/product-photography.jpg",
  //   description: "Professional product photography.",
  // },
  {
    id: 9,
    title: "Creative Concept Shoot",
    category: "Concept Shoots",
    type: "video",
    src: "videos/conceptshoot.mp4",
    description: "A creative concept brought to life.",
  },
  // {
  //   id: 11,
  //   title: "Social Media Campaign",
  //   category: "Social Media Content",
  //   type: "image",
  //   src: "/portfolio/posters/social-media-campaign.jpg",
  //   description: "Social media campaign creatives.",
  // },
  // {
  //   id: 12,
  //   title: "Motion Graphics",
  //   category: "Graphic Design",
  //   type: "video",
  //   src: "videos/color-motion.mp4",
  //   description: "Dynamic motion graphics and visual effects.",
  // },
  {
    id: 10,
    title: "Professional Shoot",
    category: "Photography",
    type: "video",
    src: "videos/shooting.mp4",
    description: "Behind the scenes of a professional shoot.",
  },
  {
    id: 11,
    title: "Creative Advertisement",
    category: "Business Ads",
    type: "video",
    src: "videos/creative.mp4",
    description: "Creative brand advertising content.",
  },
  // {
  //   id: 15,
  //   title: "Digital Event Invitation",
  //   category: "Invitation Design",
  //   type: "image",
  //   src: "/portfolio/posters/event-invitation.jpg",
  //   description: "Custom digital invitation for events.",
  // },
  {
    id: 12,
    title: "Wedding Highlights",
    category: "Wedding Videos",
    type: "video",
    src: "videos/Davinci.mp4",
    description: "Beautiful wedding moments in a highlight film.",
  },

  {
    id: 13,
    title: "Business Promotional Ad",
    category: "Business Ads",
    type: "video",
    src: "videos/business2.mp4",
    description: "Creative advertising for business growth.",
  },
  {
    id: 14,
    title: "Promotional Poster",
    category: "Poster Design",
    type: "image",
    src: "images/graphic2.jpeg",
    description: "Eye-catching promotional poster design.",
  },


];

function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All Projects");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === "All Projects"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <main className="portfolio-page">
      {/* Animated background */}
      <div className="portfolio-background">
        <div className="portfolio-orb portfolio-orb-one" />
        <div className="portfolio-orb portfolio-orb-two" />
        <div className="portfolio-grid" />
        <div className="portfolio-particles" />
      </div>

      {/* Hero */}
      <section className="portfolio-hero">
        <motion.div
          className="portfolio-hero-content"
          initial={{ opacity: 0, y: 45 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="portfolio-eyebrow">
            <Clapperboard size={16} />
            OUR CREATIVE UNIVERSE
          </span>
<h1>
  Our Creative
  <br />
  <span>Portfolio.</span>
</h1>

<p>
  Explore our videos, designs, and creative projects made to bring ideas to life.
</p>

          <div className="portfolio-hero-stats">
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
          </div>
        </motion.div>

        <motion.div
          className="portfolio-hero-art"
          animate={{ y: [0, -14, 0], rotate: [0, 2, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="portfolio-art-ring ring-one" />
          <div className="portfolio-art-ring ring-two" />

          <div className="portfolio-art-center">
          <img
            src="images/logo.png"
            alt="NexReach Logo"
            className="portfolio-hero-logo"
              />
            <small>CREATE · CAPTURE · INSPIRE</small>
            </div>

          <div className="portfolio-floating-icon icon-camera">
            <Camera size={25} />
          </div>

          <div className="portfolio-floating-icon icon-image">
            <ImageIcon size={25} />
          </div>

          <div className="portfolio-floating-icon icon-palette">
            <Palette size={25} />
          </div>
        </motion.div>
      </section>

      {/* Portfolio catalog */}
      <section className="portfolio-showcase">
        <div className="portfolio-section-heading">
          <div>
            <span className="portfolio-eyebrow">SELECTED WORKS</span>
            <h2>
              Explore Our <span>Portfolio</span>
            </h2>
          </div>

          <p>
            Every project is a new story.
            <br />
            Every detail makes a difference.
          </p>
        </div>

        {/* Category filter */}
        <div className="portfolio-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={`portfolio-filter ${
                activeCategory === category ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Project cards */}
        <motion.div layout className="portfolio-project-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                layout
                key={project.id}
                className="portfolio-project-card"
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, delay: index * 0.035 }}
                onClick={() => setSelectedProject(project)}
              >
                <div className="portfolio-project-media">
                  {project.type === "image" ? (
                    <img
                      src={project.src}
                      alt={project.title}
                      loading="lazy"
                    />
                  ) : (
                    <video
                      src={project.src}
                      muted
                      playsInline
                      preload="metadata"
                    />
                  )}

                  <div className="portfolio-media-overlay">
                    <div className="portfolio-play-button">
                      {project.type === "video" ? (
                        <Play size={24} fill="currentColor" />
                      ) : (
                        <ImageIcon size={24} />
                      )}
                    </div>
                    <span>
                      {project.type === "video"
                        ? "WATCH PROJECT"
                        : "VIEW DESIGN"}
                    </span>
                  </div>

                  <span className="portfolio-project-number">
                    {String(project.id).padStart(2, "0")}
                  </span>
                </div>

                <div className="portfolio-project-info">
                  <div>
                    <span className="portfolio-project-category">
                      {project.category}
                    </span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>

                  <div className="portfolio-project-arrow">
                    <ArrowUpRight size={21} />
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="portfolio-empty">
            <ImageIcon size={40} />
            <h3>Projects coming soon</h3>
            <p>We are preparing something creative for this category.</p>
          </div>
        )}
      </section>

      {/* Contact CTA */}
      <section className="portfolio-cta">
        <div className="portfolio-cta-glow" />

        <span className="portfolio-eyebrow">HAVE A PROJECT IN MIND?</span>

        <h2>
          Let's Create Something
          <br />
          <span>Unforgettable.</span>
        </h2>

        <p>
          Your idea deserves a creative team that can bring it to life.
        </p>

        <a href="/#contact" className="portfolio-cta-button">
          Start Your Project <ArrowUpRight size={20} />
        </a>
      </section>

      {/* Video / image modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="portfolio-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="portfolio-modal-content"
              initial={{ scale: 0.85, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.85, y: 30 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="portfolio-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close preview"
              >
                <X size={25} />
              </button>

              {selectedProject.type === "video" ? (
                <video
                  className="portfolio-modal-video"
                  src={selectedProject.src}
                  controls
                  autoPlay
                  playsInline
                />
              ) : (
                <img
                  className="portfolio-modal-image"
                  src={selectedProject.src}
                  alt={selectedProject.title}
                />
              )}

              <div className="portfolio-modal-details">
                <span>{selectedProject.category}</span>
                <h3>{selectedProject.title}</h3>
                <p>{selectedProject.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default Portfolio;
