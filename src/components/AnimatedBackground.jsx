
import { useEffect, useRef } from "react";

function AnimatedBackground() {
  const canvasRef = useRef(null);
  const backgroundRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const background = backgroundRef.current;
    const ctx = canvas.getContext("2d");

    let animationFrame;
    let particles = [];
    let trails = [];

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = {
      x: width / 2,
      y: height / 2,
      active: false,
    };

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles = [];

      const particleCount = Math.min(
        Math.floor((width * height) / 8500),
        160
      );

      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,

          radius: Math.random() * 1.8 + 0.6,

          speedX: (Math.random() - 0.5) * 0.35,
          speedY: (Math.random() - 0.5) * 0.35,

          opacity: Math.random() * 0.55 + 0.25,

          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const handleMouseMove = (event) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      mouse.active = true;

      background.style.setProperty(
        "--mouse-x",
        `${event.clientX}px`
      );

      background.style.setProperty(
        "--mouse-y",
        `${event.clientY}px`
      );

      trails.push({
        x: event.clientX,
        y: event.clientY,
        opacity: 0.8,
        radius: Math.random() * 2.5 + 1,
      });

      if (trails.length > 35) {
        trails.shift();
      }
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // GOLD PARTICLES
      particles.forEach((particle) => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        particle.phase += 0.015;

        const floating =
          Math.sin(particle.phase) * 0.4;

        if (particle.x < 0) particle.x = width;
        if (particle.x > width) particle.x = 0;

        if (particle.y < 0) particle.y = height;
        if (particle.y > height) particle.y = 0;

        let glow = 0;

        if (mouse.active) {
          const dx = particle.x - mouse.x;
          const dy = particle.y - mouse.y;

          const distance = Math.sqrt(dx * dx + dy * dy);

          glow = Math.max(0, 1 - distance / 260);
        }

        ctx.beginPath();

        ctx.arc(
          particle.x,
          particle.y,
          particle.radius + glow * 2 + floating,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = `rgba(
          221,
          170,
          69,
          ${particle.opacity + glow * 0.45}
        )`;

        ctx.shadowBlur = 8 + glow * 22;
        ctx.shadowColor = "#E87532";

        ctx.fill();

        ctx.shadowBlur = 0;
      });

      // MOUSE LIGHT TRAILS
      trails.forEach((trail, index) => {
        trail.opacity -= 0.018;
        trail.radius *= 0.985;

        if (trail.opacity <= 0) {
          trails.splice(index, 1);
          return;
        }

        ctx.beginPath();

        ctx.arc(
          trail.x,
          trail.y,
          trail.radius,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = `rgba(221, 170, 69, ${trail.opacity})`;

        ctx.shadowBlur = 15;
        ctx.shadowColor = "#E87532";

        ctx.fill();

        ctx.shadowBlur = 0;
      });

      // CONNECT PARTICLES NEAR MOUSE
      if (mouse.active) {
        particles.forEach((particle) => {
          const dx = particle.x - mouse.x;
          const dy = particle.y - mouse.y;

          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            ctx.beginPath();

            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(particle.x, particle.y);

            ctx.strokeStyle = `rgba(
              221,
              170,
              69,
              ${0.18 * (1 - distance / 150)}
            )`;

            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        });
      }

      animationFrame = requestAnimationFrame(animate);
    };

    resizeCanvas();
    animate();

    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationFrame);

      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      className="animated-background"
      ref={backgroundRef}
    >
      <div className="background-gradient" />

      <div className="background-spotlight" />

      <div className="background-orb background-orb-one" />

      <div className="background-orb background-orb-two" />

      <canvas
        ref={canvasRef}
        className="particle-canvas"
      />
    </div>
  );
}

export default AnimatedBackground;
