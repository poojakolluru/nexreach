
import { useEffect, useRef } from "react";

function FooterParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;
    let frame;
    let time = 0;

    let snow = [];
    let smoke = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Falling snow
      snow = Array.from(
        { length: Math.min(150, Math.floor(width / 10)) },
        () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 2 + 0.5,
          speed: Math.random() * 0.8 + 0.3,
          drift: Math.random() * 0.5 - 0.25,
          opacity: Math.random() * 0.55 + 0.2,
        })
      );

      smoke = [];

      // Gold smoke - left side
      for (let i = 0; i < 38; i++) {
        smoke.push({
          x: Math.random() * width * 0.32,
          y: height * (0.68 + Math.random() * 0.35),
          rx: 70 + Math.random() * 110,
          ry: 35 + Math.random() * 65,
          vx: 0.3 + Math.random() * 0.7,
          vy: 0.35 + Math.random() * 0.55,
          phase: Math.random() * 6,
          color: "221, 170, 69",
          opacity: 0.045 + Math.random() * 0.045,
        });
      }

      // Blue smoke - right side
      for (let i = 0; i < 38; i++) {
        smoke.push({
          x: width * (0.68 + Math.random() * 0.32),
          y: height * (0.68 + Math.random() * 0.35),
          rx: 70 + Math.random() * 110,
          ry: 35 + Math.random() * 65,
          vx: 0.3 + Math.random() * 0.7,
          vy: 0.35 + Math.random() * 0.55,
          phase: Math.random() * 6,
          color: "0, 145, 255",
          opacity: 0.045 + Math.random() * 0.045,
        });
      }

      // White smoke - centre bottom
      for (let i = 0; i < 42; i++) {
        smoke.push({
          x: width * (0.2 + Math.random() * 0.6),
          y: height * (0.72 + Math.random() * 0.35),
          rx: 85 + Math.random() * 130,
          ry: 40 + Math.random() * 75,
          vx: Math.random() * 0.5 - 0.25,
          vy: 0.3 + Math.random() * 0.5,
          phase: Math.random() * 6,
          color: "190, 200, 215",
          opacity: 0.035 + Math.random() * 0.035,
        });
      }
    };

    const drawSmoke = () => {
      smoke.forEach((s) => {
        const movement = Math.sin(time * 0.008 + s.phase);

        const x = s.x + movement * 22;
        const y = s.y + Math.cos(time * 0.006 + s.phase) * 12;

        ctx.save();
        ctx.translate(x, y);
        ctx.scale(1, s.ry / s.rx);

        const gradient = ctx.createRadialGradient(
          0, 0, 0,
          0, 0, s.rx
        );

        gradient.addColorStop(0, `rgba(${s.color}, ${s.opacity})`);
        gradient.addColorStop(0.4, `rgba(${s.color}, ${s.opacity * 0.65})`);
        gradient.addColorStop(1, `rgba(${s.color}, 0)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(0, 0, s.rx, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();

        // Move smoke slowly upwards and inward
        s.x += s.vx;
        s.y -= s.vy;

        if (s.y < height * 0.35) {
          s.y = height + s.ry;
          s.x = Math.random() * width;
        }

        if (s.x > width + s.rx) s.x = -s.rx;
        if (s.x < -s.rx) s.x = width + s.rx;
      });
    };

    const drawSnow = () => {
      snow.forEach((p) => {
        p.y += p.speed;
        p.x += p.drift + Math.sin(time * 0.01 + p.y * 0.01) * 0.25;

        if (p.y > height) {
          p.y = -5;
          p.x = Math.random() * width;
        }

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(255,255,255,${p.opacity})`;
        ctx.shadowBlur = 7;
        ctx.shadowColor = "#ffffff";
        ctx.fill();
        ctx.shadowBlur = 0;
      });
    };

    // Animation - no side waves
    const animate = () => {
      time++;
      ctx.clearRect(0, 0, width, height);

      drawSmoke();
      drawSnow();

      frame = requestAnimationFrame(animate);
    };

    resize();
    frame = requestAnimationFrame(animate);

    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="footer-particles" />;
}

export default FooterParticles;
