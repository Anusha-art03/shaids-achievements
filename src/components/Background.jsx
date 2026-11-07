
import { useEffect, useRef } from "react";
import "./Background.css";

export default function Background() {
  const canvasRef = useRef(null);
  const backgroundRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const background = backgroundRef.current;
    const ctx = canvas.getContext("2d");

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrame;
    let particles = [];

    const mouse = {
      x: -1000,
      y: -1000,
      active: false,
    };

    const createParticles = () => {
      const count = Math.min(
        110,
        Math.floor((width * height) / 11000)
      );

      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 1.8 + 0.7,
        gold: Math.random() > 0.78,
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      createParticles();
    };

    const handleMouseMove = (event) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      mouse.active = true;

      background.style.setProperty("--mouse-x", `${mouse.x}px`);
      background.style.setProperty("--mouse-y", `${mouse.y}px`);

      const moveX = (mouse.x / width - 0.5) * 20;
      const moveY = (mouse.y / height - 0.5) * 20;

      background.style.setProperty("--move-x", `${moveX}px`);
      background.style.setProperty("--move-y", `${moveY}px`);
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const handleScroll = () => {
      background.style.setProperty("--scroll-y", `${window.scrollY}`);
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        // Natural floating movement
        p.x += p.vx;
        p.y += p.vy;

        // Wrap particles around screen
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Mouse interaction: gently repel nearby particles
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const radius = 145;

          if (distance < radius && distance > 0) {
            const force = (radius - distance) / radius;

            p.x += (dx / distance) * force * 2.2;
            p.y += (dy / distance) * force * 2.2;
          }
        }

        // Draw particles
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

        ctx.fillStyle = p.gold
          ? "rgba(226, 190, 112, 0.85)"
          : "rgba(202, 177, 255, 0.8)";

        ctx.shadowBlur = 12;
        ctx.shadowColor = p.gold ? "#d4a72c" : "#a98af4";
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Connect nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];

          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 125) {
            const opacity = (1 - distance / 125) * 0.22;

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);

            ctx.strokeStyle = `rgba(177, 145, 240, ${opacity})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      // Draw a subtle connection between pointer and nearby particles
      if (mouse.active) {
        particles.forEach((p) => {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 115) {
            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(p.x, p.y);
            ctx.strokeStyle = `rgba(212, 167, 44, ${
              (1 - distance / 115) * 0.28
            })`;
            ctx.stroke();
          }
        });
      }

      animationFrame = requestAnimationFrame(animate);
    };

    resize();
    animate();

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="interactive-background" ref={backgroundRef}>
      <div className="ambient-orb orb-purple" />
      <div className="ambient-orb orb-gold" />

      <div className="parallax-world">
        <div className="orbital-ring ring-one" />
        <div className="orbital-ring ring-two" />
        <div className="orbital-ring ring-three" />
      </div>

      <canvas className="particle-canvas" ref={canvasRef} />

      <div className="cursor-spotlight" />
      <div className="background-vignette" />
    </div>
  );
}
