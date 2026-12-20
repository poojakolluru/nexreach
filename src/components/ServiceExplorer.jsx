
import { Link, useLocation } from "react-router-dom";

const services = [
  { title: "Wedding Films", slug: "wedding-films" },
  { title: "Hospital Shoots", slug: "hospital-shoots" },
  { title: "Business Shoots", slug: "business-shoots" },
  { title: "Video Editing", slug: "video-editing" },
  { title: "Graphic Design", slug: "graphic-design" },
];

function ServiceExplorer({ children }) {
  const location = useLocation();
  const currentSlug = location.pathname.split("/").filter(Boolean).pop();

  return (
    <section className="service-explorer">
      <div className="service-explorer-heading">
        <span>EXPLORE OUR SERVICES</span>
        <Link to="/services">← All Services</Link>
      </div>

      <div className="service-explorer-layout">
        <nav className="service-sidebar">
          {services.map((service) => (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              className={
                currentSlug === service.slug
                  ? "service-sidebar-link active"
                  : "service-sidebar-link"
              }
            >
              {service.title}
            </Link>
          ))}
        </nav>

        <div className="service-explorer-content">
          {children}
        </div>
      </div>
    </section>
  );
}

export default ServiceExplorer;
