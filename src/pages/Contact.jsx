
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Send,
  Sparkles,
  Mail,
  Phone,
  MapPin,
  Clapperboard,
  Camera,
  Palette,
  Play,
} from "lucide-react";
import "./Contact.css";

const projectTypes = [
  "Hospital Advertisement",
  "Wedding Film / Wedding Shoot",
  "Business Advertisement",
  "Video Editing",
  "Reels & Shorts",
  "Poster Design",
  "Invitation Design",
  "Graphic Design",
  "Photography / Concept Shoot",
  "Social Media Content",
  "Branding & Creative Design",
  "Other Creative Project",
];

const budgets = [
  "Let's discuss",
  "Below ₹5,000",
  "₹5,000 – ₹15,000",
  "₹10,000 – ₹20,000",
  "₹20,000 – ₹25,000",
  "₹25,000+",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    budget: "",
    timeline: "",
    message: "",
  });

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
  event.preventDefault();

  const message = `
NEW PROJECT ENQUIRY - NEXREACH

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone || "Not provided"}
Project Type: ${formData.projectType}
Budget: ${formData.budget || "Not specified"}
Timeline: ${formData.timeline || "Not specified"}

Project Details:
${formData.message}
  `;

  const whatsappURL = `https://wa.me/919666881287?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank", "noopener,noreferrer");
};
  return (
    <main className="contact-page">
      {/* Animated background */}
      <div className="contact-background">
        <div className="contact-glow contact-glow-one" />
        <div className="contact-glow contact-glow-two" />
        <div className="contact-grid" />
        <div className="contact-light-lines" />
        <div className="contact-stars" />
      </div>

      {/* Hero */}
      <section className="contact-hero">
        <motion.div
          className="contact-hero-text"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="contact-eyebrow">
            <Sparkles size={16} />
            LET'S MAKE SOMETHING EXTRAORDINARY
          </motion.div>

        <motion.h1 variants={itemVariants}>
  LET'S
  <br />
  <span className="contact-gradient-text">CONNECT.</span>
</motion.h1>

<motion.p variants={itemVariants}>
  Have a project in mind?
  <br />
  We'd love to hear from you. Share your ideas with us, and let's
  create something amazing together.
</motion.p>

          <motion.div variants={itemVariants} className="contact-hero-bottom">
            <div className="contact-scroll-indicator">
              <span />
              LET'S TALK
            </div>

            <div className="contact-hero-note">
              <span>01 / IDEA</span>
              <span>02 / CREATE</span>
              <span>03 / IMPACT</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Creative floating artwork */}
        <motion.div
          className="contact-creative-art"
          initial={{ opacity: 0, scale: 0.75, rotate: -15 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="contact-art-orbit orbit-a" />
          <div className="contact-art-orbit orbit-b" />
          <div className="contact-art-orbit orbit-c" />

          <motion.div
            className="contact-art-core"
            animate={{
              y: [0, -12, 0],
              rotate: [0, 4, -4, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="contact-core-light" />
            <Clapperboard size={65} strokeWidth={1.2} />
            <span>NEXREACH</span>
            <small>IDEAS IN MOTION</small>
          </motion.div>

          <motion.div
            className="contact-art-card art-card-one"
            animate={{ y: [0, -10, 0], rotate: [5, 8, 5] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <Camera size={23} />
            <span>CAPTURE</span>
          </motion.div>

          <motion.div
            className="contact-art-card art-card-two"
            animate={{ y: [0, 10, 0], rotate: [-8, -5, -8] }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            <Palette size={23} />
            <span>DESIGN</span>
          </motion.div>

          <motion.div
            className="contact-art-card art-card-three"
            animate={{ y: [0, -8, 0], rotate: [4, 0, 4] }}
            transition={{ duration: 3.5, repeat: Infinity }}
          >
            <Play size={22} />
            <span>CREATE</span>
          </motion.div>
        </motion.div>
      </section>

      {/* Main enquiry section */}
      <section className="contact-main-section">
        <div className="contact-section-intro">
          <span className="contact-eyebrow">YOUR NEXT BIG THING STARTS HERE</span>
          <h2>
            Tell us your <span>story.</span>
          </h2>
          <p>
            No complicated process. Just a few details, your idea,
            and a conversation that could turn into something amazing.
          </p>
        </div>

        <div className="contact-layout">
          {/* Left contact details */}
          <motion.aside
            className="contact-info-panel"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="contact-info-top">
              <span className="contact-info-label">THE CREATIVE CONNECTION</span>
              <h3>
                Let's connect
                <br />
                <span>and create.</span>
              </h3>
              <p>
                Have a project, a question, or an idea that needs a creative
                touch? We're ready to hear it.
              </p>
            </div>

            <div className="contact-info-items">
              <a href="mailto:nexreach3124@gmail.com" className="contact-info-item">
                <div className="contact-info-icon">
                  <Mail size={20} />
                </div>
                <div>
                  <span>EMAIL US</span>
                  <strong>nexreach3124@gmail.com</strong>
                </div>
                <ArrowUpRight size={18} />
              </a>

              <a href="tel:+919666881287" className="contact-info-item">
  <div className="contact-info-icon">
    <Phone size={20} />
  </div>
  <div>
    <span>CALL / WHATSAPP</span>
    <strong>+91 96668 81287</strong>
  </div>
  <ArrowUpRight size={18} />
</a>

              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <MapPin size={20} />
                </div>
                <div>
                  <span>OUR STUDIO</span>
                  <strong>Arundelpet 4/10, Near Jaya Grand, Donka Road, Guntur.</strong>
                </div>
              </div>
            </div>

            <div className="contact-info-decoration">
              <span>CREATIVE ENERGY</span>
              <div className="contact-energy-bars">
                {Array.from({ length: 18 }).map((_, index) => (
                  <i key={index} style={{ "--bar-index": index }} />
                ))}
              </div>
            </div>
          </motion.aside>

          {/* Form */}
          <motion.div
            className="contact-form-panel"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="contact-form-heading">
              <div>
                <span className="contact-form-step">PROJECT BRIEF / 01</span>
                <h3>Let's build your vision.</h3>
              </div>
              <div className="contact-form-sparkle">
                <Sparkles size={23} />
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">YOUR NAME *</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="What should we call you?"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">EMAIL ADDRESS *</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="Where can we reach you?"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-phone">PHONE NUMBER</label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    placeholder="+91"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-project">WHAT DO YOU NEED? *</label>
                  <select
                    id="contact-project"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Choose your project</option>
                    {projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-budget">PROJECT BUDGET</label>
                  <select
                    id="contact-budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                  >
                    <option value="">Select your budget</option>
                    {budgets.map((budget) => (
                      <option key={budget} value={budget}>
                        {budget}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-timeline">WHEN DO YOU NEED IT?</label>
                  <select
                    id="contact-timeline"
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleChange}
                  >
                    <option value="">Choose timeline</option>
                    <option value="As soon as possible">ASAP</option>
                    <option value="Within 1 week">Within 1 week</option>
                    <option value="Within 2-4 weeks">Within 2–4 weeks</option>
                    <option value="Flexible">I'm flexible</option>
                  </select>
                </div>
              </div>

              <div className="contact-field contact-message-field">
                <label htmlFor="contact-message">TELL US ABOUT YOUR IDEA *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Describe your vision, your goals, and what you have in mind..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-form-footer">
                <p>
                  <Sparkles size={14} />
                  Every great project starts with a conversation.
                </p>

                <button type="submit" className="contact-submit-button">
                  SEND YOUR IDEA
                  <Send size={17} />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Final creative banner */}
      <section className="contact-final-banner">
        <div className="contact-final-lines" />

        <span className="contact-eyebrow">NOT JUST ANOTHER AGENCY</span>

        <h2>
          We turn ideas
          <br />
          into <span>impact.</span>
        </h2>

        <p>
          NexReach Solutions — Turning Attention Into Business Growth.
        </p>

        <a href="/portfolio" className="contact-portfolio-link">
          EXPLORE OUR WORK <ArrowRight size={18} />
        </a>
      </section>
    </main>
  );
}

export default Contact;
