
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  Play,
  Pause,
  Film,
  Users,
  Trophy,
  ArrowDown,
  Video,
  Clapperboard,
  Building2,
  Stethoscope,
  Lightbulb,
  Smartphone,
  Camera,
  Palette,
  Share2,
  Sparkles,
} from "lucide-react";

import "./Home.css";
import CreativeStudio from "../components/CreativeStudio";

// ========================================
// NEXREACH SERVICES
// ========================================

const services = [
  {
    title: "Hospital Ads & Video Editing",
    description:
      "Build trust and showcase healthcare services through doctor interviews, hospital facility shoots, patient testimonials, and awareness videos.",
    video: "videos/hospital-ads.mp4",
    icon: Stethoscope,
  },
  {
    title: "Business Ads & Video Editing",
    description:
      "Showcase your products, services, and brand through professional promotional videos, corporate films, and social media advertisements.",
    video: "videos/business.mp4",
    icon: Building2,
  },
  {
    title: "Concept Shoot",
    description:
      "Turn creative ideas into cinematic visuals, short films, storytelling videos, and unique advertising concepts.",
    video: "videos/conceptshoot.mp4",
    icon: Lightbulb,
  },
  {
    title: "Video Editing",
    description:
      "Transform raw footage into engaging stories with cinematic edits, color grading, transitions, and professional finishing.",
    video: "videos/videoediting.mp4",
    icon: Film,
  },
  {
    title: "Reels & Shorts Editing",
    description:
      "Create high-impact Instagram Reels, YouTube Shorts, influencer content, trending edits, and engaging short-form videos.",
    video: "videos/reels.mp4",
    icon: Smartphone,
  },
  {
    title: "Professional Shooting",
    description:
      "Capture your brand, products, events, and ideas with professional camera work and cinematic visuals.",
    video: "videos/shooting.mp4",
    icon: Camera,
  },
  {
    title: "Creative Content",
    description:
      "Develop unique content ideas, visual concepts, and creative storytelling that makes your brand stand out.",
    video: "videos/creative.mp4",
    icon: Sparkles,
  },
  
  {
    title: "Color Grading & Motion Graphics",
    description:
      "Enhance videos with cinematic color, motion graphics, visual effects, and creative finishing touches.",
    video: "videos/colourgradient.mp4",
    icon: Palette,
  },
];

function TypingText({ text, delay = 0, className = "" }) {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let index = 0;
    let interval;

    const startTimer = setTimeout(() => {
      interval = setInterval(() => {
        index++;
        setDisplayedText(text.slice(0, index));

        if (index >= text.length) {
          clearInterval(interval);
        }
      }, 65);
    }, delay);

    return () => {
      clearTimeout(startTimer);
      clearInterval(interval);
    };
  }, [text, delay]);

  return <span className={className}>{displayedText}</span>;
}

// ========================================
// HOME PAGE
// ========================================

function Home() {
  const [activeService, setActiveService] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const videoRef = useRef(null);

  const selectedService = services[activeService];

  // ========================================
  // AUTOMATIC SERVICE TRANSITION EVERY 7 SEC
  // ========================================

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveService((current) => (current + 1) % services.length);
    }, 7000);

    return () => clearInterval(timer);
  }, []);

  // ========================================
  // LOAD AND AUTOPLAY SELECTED SERVICE VIDEO
  // ========================================

  useEffect(() => {
    const video = videoRef.current;

    if (video) {
      video.load();

      video
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  }, [activeService]);

  // ========================================
  // SERVICE CLICK
  // ========================================

  const handleServiceClick = (index) => {
    setActiveService(index);
  };

  // ========================================
  // VIDEO PLAY / PAUSE
  // ========================================

  const handlePlayPause = () => {
    const video = videoRef.current;

    if (!video) return;

    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  // ========================================
  // ONE-TIME SCROLL REVEAL ANIMATION
  // ========================================

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal-on-scroll");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
      }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // ========================================
  // CONTACT FORM -> WHATSAPP
  // ========================================

  const handleContactSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const clientName = formData.get("clientName");
    const businessName = formData.get("businessName");
    const businessType = formData.get("businessType");
    const service = formData.get("service");
    const budget = formData.get("budget");
    const phone = formData.get("phone");
    const description = formData.get("description");

    const message = `
Hello NexReach! I have a project enquiry.

CLIENT DETAILS
Name: ${clientName}
Business / Brand: ${businessName}
Business Type: ${businessType}
Phone: ${phone}

PROJECT DETAILS
Required Service: ${service}
Project Budget: ${budget}

Project Description:
${description}

I would like to discuss this project with your team.
    `;

    const whatsappURL = `https://wa.me/919666881287?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank");
  };

  // ========================================
  // JSX
  // ========================================

  return (
    <main className="home-page">

      {/* ==================================
          HERO SECTION
      ================================== */}

      <section className="hero-section">

        <div className="hero-content">

          <p className="hero-eyebrow">
             LET'S MAKE IT VISUAL
          </p>

          
<h1 className="hero-title">
  <TypingText text="Your moments." delay={300} />
  <br />

  <TypingText
    text="Our magic."
    delay={1500}
    className="hero-gradient-text"
  />
  <br />

  One unforgettable story.
</h1>

          <p className="hero-description">
             Bringing your ideas to life through creative editing, cinematic visuals, and storytelling.
          </p>

          <div className="hero-actions">

            <Link to="/contact" className="hero-primary-btn">
              Start Your Project
              <ArrowRight size={20} />
            </Link>

            <Link to="/portfolio" className="hero-secondary-btn">
              <span className="play-circle">
                <Play size={18} fill="currentColor" />
              </span>
              Watch Reel
            </Link>

          </div>

          <div className="hero-stats">

            <div className="stat-item">
              <Film size={32} />

              <div>
                <h3>200+</h3>
                <p>Projects Completed</p>
              </div>
            </div>

            <div className="stat-item">
              <Users size={32} />

              <div>
                <h3>100+</h3>
                <p>Happy Clients</p>
              </div>
            </div>

            <div className="stat-item">
              <Trophy size={32} />

              <div>
                <h3>3+</h3>
                <p>Years of Excellence</p>
              </div>
            </div>

          </div>

        </div>

        {/* HERO BACKGROUND IMAGE */}

        <div className="hero-visual">

          <img
            src="/images/2.jfif"
            alt="Cinematic golden film background"
            className="hero-filmstrip"
          />

          <div className="hero-light-beam"></div>

          {/* CAMERA IMAGE OPTIONAL */}

          {/*
          <img
            src="/images/1.jfif"
            alt="Professional cinematic camera"
            className="hero-camera-image"
          />
          */}

          <div className="hero-dark-overlay"></div>

        </div>

        

      </section>


      {/* ==================================
          CREATIVE SOFTWARE SHOWCASE
      ================================== */}

      <CreativeStudio />


      {/* ==================================
          WHO WE ARE SECTION
      ================================== */}

      <section className="home-intro">

        <p className="section-eyebrow">
          WHO WE ARE
        </p>

        <h2>
          Creativity that makes
          <span> your brand stand out.</span>
        </h2>

        <p>
          NexReach helps brands grow through creative storytelling,
          digital marketing, professional video production,
          and powerful visual experiences.
        </p>

        <Link to="/about" className="intro-link">
          Discover NexReach
          <ArrowUpRight size={18} />
        </Link>

      </section>


      {/* ==================================
          NEXREACH SERVICES VIDEO SHOWCASE
      ================================== */}

      <section className="nex-services-section" id="services">

        {/* SERVICES HEADING */}

        <div className="nex-services-heading">

          <p className="nex-services-eyebrow">
            <span></span>
            WHAT WE CREATE
          </p>

          <h2>
            Professional Video
            <br />
            <span>& Content Services.</span>
          </h2>

          <p>
            From concept to creation — we bring your ideas to life
            with creative storytelling and professional production.
          </p>

        </div>


        {/* LEFT SERVICES + RIGHT VIDEO */}

        <div className="nex-services-layout">

          {/* LEFT SIDE SERVICE LIST */}

          <div className="nex-services-list">

            {services.map((service, index) => {

              const Icon = service.icon;

              return (
                <button
                  key={service.title}
                  className={`nex-service-item ${
                    activeService === index ? "active" : ""
                  }`}
                  onClick={() => handleServiceClick(index)}
                >

                  <Icon
                    size={22}
                    className="nex-service-icon"
                  />

                  <span>{service.title}</span>

                  <ArrowUpRight
                    size={18}
                    className="nex-service-arrow"
                  />

                </button>
              );
            })}

          </div>


          {/* RIGHT SIDE VIDEO SHOWCASE */}

          <div className="nex-service-video-card">

            <video
  ref={videoRef}
  key={selectedService.video}
  src={selectedService.video}
  className="nex-service-video"
  autoPlay
  muted
  loop
  playsInline
  preload="none"
  onPlay={() => setIsPlaying(true)}
  onPause={() => setIsPlaying(false)}
/>

            {/* VIDEO OVERLAY */}

            <div className="nex-service-video-overlay">

              <div
                className="nex-service-video-content"
                key={selectedService.title}
              >

                <p className="nex-video-eyebrow">
                  NEXREACH CREATIVE /{" "}
                  {String(activeService + 1).padStart(2, "0")}
                </p>

                <h3>{selectedService.title}</h3>

                <p className="nex-video-description">
                  {selectedService.description}
                </p>

                <div className="nex-video-actions">

                  <button
                    className="nex-watch-button"
                    onClick={handlePlayPause}
                  >

                    {isPlaying ? (
                      <Pause size={18} />
                    ) : (
                      <Play size={18} fill="currentColor" />
                    )}

                    {isPlaying ? "Pause Video" : "Play Video"}

                  </button>

                  <Link
                    to="/contact"
                    className="nex-project-button"
                  >
                    Start a Project
                    <ArrowUpRight size={18} />
                  </Link>

                </div>

              </div>

              <div className="nex-video-number">

                <span>
                  {String(activeService + 1).padStart(2, "0")}
                </span>

                {" / "}

                {String(services.length).padStart(2, "0")}

              </div>

            </div>

          </div>

        </div>


        {/* SERVICES FOOTER */}

        <div className="nex-services-footer">

          <span>CREATIVITY WITHOUT LIMITS</span>

          <span>
            TURNING ATTENTION INTO BUSINESS GROWTH
          </span>

        </div>

      </section>


      {/* ==================================
          OUR CREATIVE PROCESS
      ================================== */}

      <section className="creative-process-section" id="process">

        <div className="process-heading reveal-on-scroll">

          <p className="process-eyebrow">
            <span className="process-eyebrow-line"></span>
            HOW WE WORK
          </p>

          <h2>
            From Idea to <span>Impact.</span>
          </h2>

          <p>
            Every great project starts with an idea.
            We turn your vision into a powerful creative experience.
          </p>

        </div>


        <div className="process-timeline">

          {[
            {
              number: "01",
              title: "Discover",
              description:
                "We understand your brand, goals, audience, and creative vision.",
              icon: "✦",
            },
            {
              number: "02",
              title: "Plan",
              description:
                "We develop the concept, script, storyboard, and creative strategy.",
              icon: "⌘",
            },
            {
              number: "03",
              title: "Shoot",
              description:
                "Our team captures your ideas with professional production.",
              icon: "◉",
            },
            {
              number: "04",
              title: "Edit",
              description:
                "We bring everything together with editing, color, and motion.",
              icon: "▣",
            },
            {
              number: "05",
              title: "Deliver",
              description:
                "Your final content is polished, optimized, and ready to shine.",
              icon: "↗",
            },
          ].map((step, index) => (

            <div
              className="process-step reveal-on-scroll"
              key={step.number}
              style={{ "--reveal-delay": `${index * 120}ms` }}
            >

              <div className="process-step-top">

                <span className="process-number">
                  {step.number}
                </span>

                <div className="process-icon">
                  {step.icon}
                </div>

              </div>

              <h3>{step.title}</h3>

              <p>{step.description}</p>

              <div className="process-step-line"></div>

            </div>

          ))}

        </div>


        <div className="process-bottom reveal-on-scroll">

          <span>YOUR IDEA</span>

          <span className="process-bottom-line"></span>

          <span>OUR CREATION</span>

        </div>

      </section>


      {/* ==================================
          CINEMATIC CONTACT CTA + ENQUIRY FORM
          ONLY ONE CONTACT SECTION
      ================================== */}

      <section className="nex-contact-cta" id="contact-cta">

        <div className="contact-cta-glow"></div>


        <div className="contact-cta-content reveal-on-scroll">

          <div className="contact-enquiry-layout">

            {/* LEFT SIDE - CTA TEXT */}

            <div className="contact-cta-left">

              <p className="contact-cta-eyebrow">
                <span className="contact-cta-dot"></span>
                LET'S CREATE SOMETHING EXTRAORDINARY
              </p>

              <h2 className="contact-main-heading">

                <span className="typewriter-text">
                  Have an idea?
                </span>

                {/* <br /> */}

                <span>Let's make it</span>

                <br />

                unforgettable.

              </h2>

              <p className="contact-cta-description">
                From stunning video edits to powerful brand ads,
                we turn your vision into content that captures
                attention and makes your brand stand out.
              </p>

              <div className="contact-cta-trust">

                <span className="contact-cta-trust-line"></span>

                <p>
                  YOUR BRAND. OUR CREATIVE VISION.
                </p>

              </div>

            </div>


            {/* RIGHT SIDE - PROJECT ENQUIRY FORM */}

            <div className="contact-form-card">

              <div className="contact-form-heading">

                

                <h3>
                  Let's discuss your project.
                </h3>

                

              </div>


              <form
                className="nexreach-contact-form"
                onSubmit={handleContactSubmit}
              >

                {/* CLIENT NAME + BUSINESS NAME */}

                <div className="contact-form-row">

                  <div className="contact-form-group">

                    <label htmlFor="clientName">
                      Your Name *
                    </label>

                    <input
                      type="text"
                      id="clientName"
                      name="clientName"
                      placeholder="Enter your name"
                      required
                    />

                  </div>


                  <div className="contact-form-group">

                    <label htmlFor="businessName">
                      Business / Brand *
                    </label>

                    <input
                      type="text"
                      id="businessName"
                      name="businessName"
                      placeholder="Your business name"
                      required
                    />

                  </div>

                </div>


                {/* BUSINESS TYPE + SERVICE */}

                <div className="contact-form-row">

                  <div className="contact-form-group">

                    <label htmlFor="businessType">
                      Business Type *
                    </label>

                    <select
                      id="businessType"
                      name="businessType"
                      required
                      defaultValue=""
                    >

                      <option value="" disabled>
                        Select business type
                      </option>

                      <option>Hospital / Healthcare</option>
                      <option>Real Estate</option>
                      <option>Education</option>
                      <option>Restaurant / Food</option>
                      <option>Retail / E-commerce</option>
                      <option>Personal Brand / Influencer</option>
                      <option>Corporate Business</option>
                      <option>Startup</option>
                      <option>Other</option>

                    </select>

                  </div>


                  <div className="contact-form-group">

                    <label htmlFor="service">
                      Required Service *
                    </label>

                    <select
                      id="service"
                      name="service"
                      required
                      defaultValue=""
                    >

                      <option value="" disabled>
                        Select a service
                      </option>

                      <option>Hospital Ads & Video Editing</option>
                      <option>Business Ads & Video Editing</option>
                      <option>Concept Shoot</option>
                      <option>Video Editing</option>
                      <option>Reels & Shorts Editing</option>
                      <option>Professional Shooting</option>
                      <option>Creative Content</option>
                      <option>Social Media Content</option>
                      <option>Color Grading & Motion Graphics</option>
                      <option>Multiple Services</option>

                    </select>

                  </div>

                </div>


                {/* BUDGET + PHONE */}

                <div className="contact-form-row">

                  <div className="contact-form-group">

                    <label htmlFor="budget">
                      Project Budget *
                    </label>

                    <select
                      id="budget"
                      name="budget"
                      required
                      defaultValue=""
                    >

                      <option value="" disabled>
                        Select your budget
                      </option>

                      <option>Below ₹5,000</option>
                      <option>₹5,000 – ₹10,000</option>
                      <option>₹10,000 – ₹25,000</option>
                      <option>₹25,000 – ₹50,000</option>
                      <option>₹50,000+</option>
                      <option>Let's discuss</option>

                    </select>

                  </div>


                  <div className="contact-form-group">

                    <label htmlFor="phone">
                      Phone Number *
                    </label>

                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="+91 XXXXX XXXXX"
                      pattern="[+]?[0-9 ]{10,15}"
                      required
                    />

                  </div>

                </div>


                {/* PROJECT DESCRIPTION */}

                <div className="contact-form-group">

                  <label htmlFor="description">
                    Project Description *
                  </label>

                  <textarea
                    id="description"
                    name="description"
                    placeholder="Tell us about your business, project idea, video requirements, goals..."
                    rows="4"
                    required
                  ></textarea>

                </div>


                {/* WHATSAPP SUBMIT BUTTON */}

                <button
                  type="submit"
                  className="contact-form-submit"
                >

                  Send Enquiry on WhatsApp

                  <ArrowUpRight size={20} />

                </button>


                <p className="contact-form-note">

                  <span>✦</span>

                  Your project details will open directly in WhatsApp.

                </p>

              </form>

            </div>

          </div>


          {/* CONTACT SECTION FOOTER */}

          <div className="contact-cta-bottom">

            <span>
              CREATIVE IDEAS. POWERFUL RESULTS.
            </span>

            <span>
              NEXREACH © 2026
            </span>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Home;
