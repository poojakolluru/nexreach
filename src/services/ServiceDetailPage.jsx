
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

function ServiceDetailPage({ data }) {
  return (
    <main
      className="detail-page"
      style={{ "--service-accent": data.accent }}
    >
      <section
        className="detail-hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(10,12,17,.96), rgba(10,12,17,.55)), url("${asset(data.heroImage)}")`,
        }}
      >
        <div className="detail-hero-glow" />

        <div className="detail-hero-content">
          <Link to="/services" className="detail-back">
            <ArrowLeft size={17} />
            Back to Services
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="detail-eyebrow">{data.eyebrow}</span>

            <h1>
              {data.title}
              <br />
              <span>{data.highlight}</span>
            </h1>

            <p>{data.description}</p>

            <Link to="/contact" className="detail-button">
              Discuss Your Project
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>

          <div className="detail-hero-bottom">
            <span>{data.number}</span>
            <p>{data.bottomText}</p>
          </div>
        </div>
      </section>

      <section className="detail-intro">
        <div>
          <span className="detail-section-label">OUR APPROACH</span>
          <h2>
            {data.introTitle}
            <span>{data.introHighlight}</span>
          </h2>
        </div>
        <p>{data.introDescription}</p>
      </section>

      <section className="detail-work">
        <div className="detail-section-heading">
          <span className="detail-section-label">OUR WORK</span>
          <h2>Visuals that make an impact.</h2>
          <p>{data.workDescription}</p>
        </div>

        <div className="detail-video-grid">
          {data.videos.map((video, index) => (
            <motion.div
              className="detail-video-card"
              key={video.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
            >
              <video
                src={asset(video.src)}
                poster={video.poster ? asset(video.poster) : undefined}
                controls
                preload="metadata"
                playsInline
              />

              <div className="detail-video-caption">
                <span>0{index + 1}</span>
                <h3>{video.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="detail-offerings">
        <div>
          <span className="detail-section-label">WHAT WE OFFER</span>
          <h2>Everything your project needs.</h2>
          <p>{data.offerDescription}</p>
        </div>

        <div className="detail-offering-list">
          {data.offerings.map((item) => (
            <div className="detail-offering-item" key={item}>
              <CheckCircle2 size={19} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="detail-process">
        <span className="detail-section-label">OUR PROCESS</span>
        <h2>From idea to impact.</h2>

        <div className="detail-process-grid">
          {data.process.map((step, index) => (
            <div className="detail-process-card" key={step.title}>
              <span>0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="detail-ending">
        <span>{data.ctaEyebrow}</span>
        <h2>
          {data.ctaTitle}
          <br />
          <strong>{data.ctaHighlight}</strong>
        </h2>
        <p>{data.ctaDescription}</p>

        <Link to="/contact" className="detail-button">
          Let's Talk
          <ArrowUpRight size={18} />
        </Link>
      </section>
    </main>
  );
}

export default ServiceDetailPage;
