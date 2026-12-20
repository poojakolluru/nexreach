
import { motion } from "framer-motion";
import {
  Clapperboard,
  Film,
  Palette,
  Video,
  Sparkles,
  Target,
  Lightbulb,
  Layers,
  ArrowUpRight,
  Play,
  Eye,
  Zap,
  Heart,
} from "lucide-react";

import "./About.css";

const fadeUp = {
  hidden: { opacity: 0, y: 45 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const expertise = [
  {
    icon: <Video size={28} />,
    number: "01",
    title: "Video Editing",
    description:
      "Turning raw footage into polished, engaging visual stories with rhythm, emotion, and purpose.",
  },
  {
    icon: <Film size={28} />,
    number: "02",
    title: "Reels & Shorts",
    description:
      "Creating scroll-stopping short-form content designed to capture attention in seconds.",
  },
  {
    icon: <Palette size={28} />,
    number: "03",
    title: "Creative Design",
    description:
      "Designing bold and memorable visuals that communicate your brand's personality.",
  },
  {
    icon: <Clapperboard size={28} />,
    number: "04",
    title: "Video Production",
    description:
      "Bringing ideas to life through thoughtful concepts, shoots, and cinematic storytelling.",
  },
];

const process = [
  {
    number: "01",
    title: "Discover",
    description:
      "We understand your brand, audience, goals, and the story you want to tell.",
  },
  {
    number: "02",
    title: "Concept",
    description:
      "We shape your idea into a creative direction with a clear visual identity.",
  },
  {
    number: "03",
    title: "Create",
    description:
      "Our creative process brings together editing, visuals, sound, and storytelling.",
  },
  {
    number: "04",
    title: "Refine",
    description:
      "We polish every detail to make the final output feel intentional and impactful.",
  },
  {
    number: "05",
    title: "Deliver",
    description:
      "Your finished creative work is ready to connect with your audience.",
  },
];

const values = [
  {
    icon: <Lightbulb size={24} />,
    title: "Ideas First",
    description:
      "Every great project starts with a good idea. We understand your vision before bringing it to life.",
  },
  {
    icon: <Eye size={24} />,
    title: "Attention to Detail",
    description:
      "We focus on every little detail to make our work look polished and professional.",
  },
  {
    icon: <Zap size={24} />,
    title: "Creative Impact",
    description:
      "We create visuals that grab attention, tell stories, and make your brand memorable.",
  },
  {
    icon: <Heart size={24} />,
    title: "Built with Passion",
    description:
      "We put creativity, dedication, and care into everything we create.",
  },
];

const About = () => {
  return (
    <main className="about-page">
      {/* HERO SECTION */}
      <section className="about-hero">
        <div className="about-bg-glow about-bg-glow-one" />
        <div className="about-bg-glow about-bg-glow-two" />
        <div className="about-particle-field" />

        <div className="about-hero-content">
          <motion.p
            className="about-eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Sparkles size={15} />
            BEHIND THE CREATIVE
          </motion.p>

          <motion.h1
            className="about-hero-title"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
          >
            We turn ideas
            <br />
            into <span>visual stories.</span>
          </motion.h1>

          <motion.p
            className="about-hero-description"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
          >
            We are NexReach — a creative studio passionate about
            transforming ordinary visuals into meaningful experiences
            through video, design, and storytelling.
          </motion.p>

          <motion.div
            className="about-hero-actions"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <a href="/#contact" className="about-gradient-btn">
              Let's Create Together
              <ArrowUpRight size={18} />
            </a>

            <a href="/#services" className="about-outline-btn">
              <Play size={15} />
              Explore Our Work
            </a>
          </motion.div>

          <motion.div
            className="about-hero-bottom"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <span>CREATIVE IDEAS</span>
            <span className="about-bottom-line" />
            <span>POWERFUL VISUALS</span>
          </motion.div>
        </div>

        <div className="about-hero-decoration">
          <div className="about-orbit orbit-one" />
          <div className="about-orbit orbit-two" />
          <div className="about-orbit-center">
            <Clapperboard size={65} strokeWidth={1.1} />
          </div>
          <span className="orbit-label orbit-label-top">
            VISUAL
          </span>
          <span className="orbit-label orbit-label-bottom">
            STORYTELLING
          </span>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="about-who section-padding">
        <motion.div
          className="about-who-left"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <p className="about-section-eyebrow">WHO WE ARE</p>

          <h2 className="about-section-title">
            Creativity is not
            <br />
            just what we do.
            <br />
            <span>It's how we think.</span>
          </h2>
        </motion.div>

        <motion.div
          className="about-who-right"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <p>
            At NexReach, we believe every brand has a story worth
            telling. Our role is to discover that story and bring
            it to life through powerful visuals and creative
            experiences.
          </p>

          <p>
            From video editing and short-form content to creative
            design and production, we combine imagination with
            purpose to help ideas stand out in a crowded digital
            world.
          </p>

          <p className="about-highlight-text">
            We don't just create content. We create the way your
            story is seen, felt, and remembered.
          </p>
        </motion.div>
      </section>


{/* FOUNDER / BUSINESS HEAD SECTION */}
<section className="founder-section">
  <div className="founder-glow"></div>

  <motion.div
    className="founder-image-wrapper"
    initial={{ opacity: 0, x: -60 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.9 }}
  >
    <div className="founder-image-frame">
      <img
        src={`${import.meta.env.BASE_URL}images/lead.png`}
        alt="NexReach Founder"
        className="founder-image"
      />

      <div className="founder-image-overlay"></div>

      <div className="founder-image-label">
        <span className="founder-label-dot"></span>
        THE PERSON BEHIND THE VISION
      </div>
    </div>

    <span className="founder-image-number">01</span>
  </motion.div>

  <motion.div
    className="founder-content"
    initial={{ opacity: 0, x: 60 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.9, delay: 0.15 }}
  >
    <p className="founder-eyebrow">
      <span></span>
      MEET THE LEADER
    </p>

    <h2 className="founder-title">
      Behind every vision,
      <br />
      there is a <span>visionary.</span>
    </h2>

    <div className="founder-name-block">
      <h3>S. Naga Uday Kiran</h3>
      <p>FOUNDER & BUSINESS HEAD — NEXREACH</p>
    </div>

    <p className="founder-description">
      Every great journey begins with a vision. With a passion
      for creativity, innovation, and meaningful connections,
      S. Naga Uday Kiran leads NexReach with the ambition to turn
      ideas into impactful brand experiences.
    </p>

    <p className="founder-description">
      At NexReach, the focus is simple — understand every
      brand's story, bring fresh ideas to life, and create
      work that leaves a lasting impression.
    </p>

    <div className="founder-quote">
      <span className="quote-mark">“</span>
      <p>
        Great things begin with a vision.
        What matters is having the courage to bring it to life.
      </p>
    </div>

    <div className="founder-bottom">
      <span>VISION</span>
      <span className="founder-bottom-line"></span>
      <span>LEADERSHIP</span>
      <span className="founder-bottom-line"></span>
      <span>CREATIVITY</span>
    </div>
  </motion.div>
</section>


      {/* WHAT MAKES US DIFFERENT */}
      <section className="about-difference section-padding">
        <div className="about-section-heading">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="about-section-eyebrow">
              THE NEXREACH DIFFERENCE
            </p>

            <h2 className="about-section-title">
              Not just creative.
              <br />
              <span>Creatively intentional.</span>
            </h2>
          </motion.div>

          <motion.p
            className="about-section-side-text"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            Every detail has a reason. Every visual has a purpose.
            Every project is an opportunity to create something
            memorable.
          </motion.p>
        </div>

        <div className="about-values-grid">
          {values.map((value, index) => (
            <motion.article
              className="about-value-card"
              key={value.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
            >
              <div className="about-value-icon">{value.icon}</div>

              <h3>{value.title}</h3>

              <p>{value.description}</p>

              <span className="about-value-number">
                0{index + 1}
              </span>
            </motion.article>
          ))}
        </div>
      </section>

      {/* OUR EXPERTISE */}
      <section className="about-expertise section-padding">
        <motion.div
          className="about-section-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div>
            <p className="about-section-eyebrow">
              WHAT WE DO
            </p>

            <h2 className="about-section-title">
              Our creative
              <br />
              <span>expertise.</span>
            </h2>
          </div>

          <p className="about-section-side-text">
            A collection of creative skills designed to bring
            your vision to life.
          </p>
        </motion.div>

        <div className="about-expertise-list">
          {expertise.map((item, index) => (
            <motion.article
              className="about-expertise-item"
              key={item.title}
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: index * 0.1 }}
            >
              <span className="about-expertise-number">
                {item.number}
              </span>

              <div className="about-expertise-icon">
                {item.icon}
              </div>

              <div className="about-expertise-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <ArrowUpRight
                className="about-expertise-arrow"
                size={25}
              />
            </motion.article>
          ))}
        </div>
      </section>

      {/* OUR CREATIVE PROCESS */}
      <section className="about-process section-padding">
        <motion.div
          className="about-process-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="about-section-eyebrow">
            HOW WE BRING IDEAS TO LIFE
          </p>

          <h2 className="about-section-title">
            From first thought
            <br />
            to <span>final frame.</span>
          </h2>

          <p className="about-process-intro">
            Our creative process keeps every project focused,
            collaborative, and thoughtfully crafted.
          </p>
        </motion.div>

        <div className="about-process-timeline">
          {process.map((step, index) => (
            <motion.article
              className="about-process-step"
              key={step.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
            >
              <div className="about-process-top">
                <span>{step.number}</span>
                <div className="about-process-dot" />
              </div>

              <h3>{step.title}</h3>

              <p>{step.description}</p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* OUR PHILOSOPHY */}
      <section className="about-philosophy section-padding">
        <div className="about-philosophy-glow" />

        <motion.div
          className="about-philosophy-content"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <p className="about-section-eyebrow">
            OUR CREATIVE PHILOSOPHY
          </p>

          <h2>
            Great visuals
            <br />
            catch the eye.
            <br />
            <span>Great stories stay.</span>
          </h2>

          <p>
            We believe the strongest creative work is the kind
            that makes people pause, feel something, and remember
            what they saw.
          </p>
        </motion.div>
      </section>

      {/* FINAL CONTACT */}
      <section className="about-final-section">
        <motion.div
          className="about-final-content"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <p className="about-section-eyebrow">
            YOUR IDEA IS THE NEXT STORY
          </p>

          <h2>
            Let's make
            <br />
            something <span>remarkable.</span>
          </h2>

          <p>
            Have a concept, a brand, or a story waiting to be
            told? Let's bring it to life.
          </p>

          <a href="/contact" className="about-gradient-btn">
            Start a Conversation
            <ArrowUpRight size={18} />
          </a>
        </motion.div>
      </section>
    </main>
  );
};

export default About;
