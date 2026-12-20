import { useState, useRef, useEffect } from "react";
import {
  Palette,
  Film,
  WandSparkles,
  Image,
  Play,
  ArrowUpRight,
} from "lucide-react";


const tools = [
  {
    name: "DaVinci Resolve",
    icon: Palette,
    video: "videos/Davinci.mp4",
    description: "Cinematic Color Grading & Professional Editing",
  },
  {
    name: "Premiere Pro",
    icon: Film,
    video: "videos/premiere.mp4",
    description: "Professional Video Editing & Storytelling",
  },
  {
    name: "After Effects",
    icon: WandSparkles,
    video: "videos/aftereffects.mp4",
    description: "Motion Graphics & Visual Effects",
  },
  {
    name: "Photoshop",
    icon: Image,
    video: "videos/photoshop.mp4",
    description: "Creative Photo Manipulation & Design",
  },
];

function CreativeStudio() {
  const [activeTool, setActiveTool] = useState(0);
  const videoRef = useRef(null);

  const selectedTool = tools[activeTool];

  const playShowreel = () => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        console.log("Click the video play control to start.");
      });
    }
  };

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
    }
  }, [activeTool]);

  return (
    <section className="creative-studio" id="creative-studio">
      <div className="studio-heading">
        <p className="studio-eyebrow">
          <span className="gold-line"></span>
          NEXREACH CREATIVE STUDIO
        </p>

        <h2>
          Creativity Meets <span>Technology.</span> 
        </h2>

        <p className="studio-description">
          Explore our creative world of video editing, visual effects, and stunning designs.
        </p>
      </div>

      <div className="studio-tabs">
        {tools.map((tool, index) => {
          const Icon = tool.icon;

          return (
            <button
              key={tool.name}
              className={`studio-tab ${
                activeTool === index ? "active" : ""
              }`}
              onClick={() => setActiveTool(index)}
            >
              <Icon size={23} />
              <span>{tool.name}</span>
            </button>
          );
        })}
      </div>

      <div className="studio-video-container">
        <video
          ref={videoRef}
          key={selectedTool.video}
          className="studio-video"
          src={selectedTool.video}
          controls
          playsInline
          preload="metadata"
        />

        <div className="studio-video-overlay">
          <div className="video-overlay-content">
            <p className="video-category">
              NEXREACH / {selectedTool.name.toUpperCase()}
            </p>

            <h3>{selectedTool.name}</h3>

            <p>{selectedTool.description}</p>

            <button
              className="showreel-button"
              onClick={playShowreel}
            >
              <span className="showreel-play">
                <Play size={17} fill="currentColor" />
              </span>
              Watch Showreel
              <ArrowUpRight size={18} />
            </button>
          </div>

          <div className="video-index">
            0{activeTool + 1} <span>/ 04</span>
          </div>
        </div>
      </div>

      <div className="studio-bottom-text">
        <span>CREATIVITY WITHOUT LIMITS</span>
        <span>DESIGNED BY NEXREACH</span>
      </div>
    </section>
  );
}

export default CreativeStudio;