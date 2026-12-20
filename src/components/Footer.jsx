import { Mail, Phone, MapPin } from "lucide-react";

import {
  FaYoutube,
  FaInstagram,
  FaLinkedin,
  FaFacebookF,
} from "react-icons/fa";

import { FaXTwitter } from "react-icons/fa6";
import { Link } from "react-router-dom";
import "./components.css";
import FooterParticles from "./FooterParticles";

function Footer() {
  const logoPath = `${import.meta.env.BASE_URL}images/logo.png`;

  return (
    <footer className="footer">
      <FooterParticles />

      <div className="footer-main">

        {/* Brand */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <img
              src={logoPath}
              alt="NexReach Logo"
              className="footer-logo-img"
            />
          </Link>

          <p>
            Creative video editing, visual storytelling,
            and digital experiences that make brands stand out.
          </p>
        </div>

        {/* Explore */}
        <div className="footer-column">
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/services">Services</Link>
          <Link to="/portfolio">Portfolio</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Services */}
        <div className="footer-column">
          <h4>Our Services</h4>
          <Link to="/services/wedding-films">Wedding Films</Link>
          <Link to="/services/hospital-shoots">Hospital Shoots</Link>
          <Link to="/services/business-shoots">Business Shoots</Link>
          <Link to="/services/video-editing">Video Editing</Link>
          <Link to="/services/graphic-design">Graphic Design</Link>
        </div>

        {/* Contact */}
        <div className="footer-column footer-contact">
          <h4>Get In Touch</h4>

          <p>
            <Mail size={17} />
            <span>nexreach3124@gmail.com</span>
          </p>

          <p>
            <Phone size={17} />
            <span>9666881287</span>
          </p>

          <p>
            <MapPin size={17} />
            <span>Arundelpet 4/10, Near Jaya Grand, Donka Road, Guntur.</span>
          </p>
        </div>

        {/* Social Media */}
        <div className="footer-column footer-social">
          <h4>Follow Us</h4>

          <div className="footer-social-links">

            <a
              href="https://www.youtube.com/@Sbpresents-3124"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
            >
              <FaYoutube />
            </a>

            <a
              href="https://www.instagram.com/nexreach3124/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>

            <a
              href="https://www.facebook.com/share/1DcLQ6pzEH/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>

            <a
              href="mailto:nexreach3124@gmail.com"
              aria-label="Email"
            >
              <Mail />
            </a>

          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} NexReach.
          All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;