
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

function ServiceCard({ title, description, image, number, link }) {
  return (
    <ScrollReveal>
      <motion.div
        className="service-card"
        whileHover={{ y: -12 }}
        transition={{ duration: 0.35 }}
      >
        <div className="service-card-image">
          <img src={image} alt={title} />

          <div className="service-card-overlay">
            <span className="service-number">{number}</span>

            <motion.div
              className="service-arrow"
              whileHover={{ rotate: 45, scale: 1.15 }}
            >
              <ArrowUpRight size={24} />
            </motion.div>
          </div>
        </div>

        <div className="service-card-content">
          <h3>{title}</h3>
          <p>{description}</p>

          <a href={link} className="service-card-link">
            Explore Service
            <ArrowUpRight size={17} />
          </a>
        </div>
      </motion.div>
    </ScrollReveal>
  );
}

export default ServiceCard;
