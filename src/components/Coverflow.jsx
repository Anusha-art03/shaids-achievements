
import { useRef, useState, useEffect } from "react";
import "./Coverflow.css";
import FloatingElements from "./FloatingElements";

const achievements = [
  {
    category: "HACKATHON",
    title: "Hackathon Winners",
    description:
      "First place at National Tech Hackathon 2026 with AI-powered urban planning solution.",
    year: "2026",
    image: "/images/hackathon.jpg",
  },
  {
    category: "RESEARCH",
    title: "Research Publication",
    description:
      "Groundbreaking ML research in healthcare diagnostics published internationally.",
    year: "2026",
    image: "/images/research.jpg",
  },
  {
    category: "SPORTS",
    title: "Sports Champions",
    description:
      "Inter-university basketball championship winners for three consecutive years.",
    year: "2026",
    image: "/images/sports.jpg",
  },
  {
    category: "CULTURAL",
    title: "Cultural Excellence",
    description:
      "First prize in Regional Cultural Festival with traditional performances.",
    year: "2026",
    image: "/images/cultural.jpg",
  },
  {
    category: "ACADEMICS",
    title: "Academic Awards",
    description:
      "Multiple students recognized with prestigious national scholarships.",
    year: "2026",
    image: "/images/academic.jpg",
  },
];

function getOffset(index, active, total) {
  let offset = index - active;

  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;

  return offset;
}

export default function Coverflow() {
  const [active, setActive] = useState(0);

  const wheelLock = useRef(false);
  const stageRef = useRef(null);

  // TOUCH + MOUSE DRAG REFERENCES
  const dragStart = useRef(null);
  const suppressClickUntil = useRef(0);

  // NEXT ACHIEVEMENT
  const next = () => {
    setActive((current) => (current + 1) % achievements.length);
  };

  // PREVIOUS ACHIEVEMENT
  const previous = () => {
    setActive(
      (current) =>
        (current - 1 + achievements.length) % achievements.length
    );
  };

  // MOUSE WHEEL SLIDING
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let unlockTimer;

    const handleWheelEvent = (event) => {
      event.preventDefault();

      if (wheelLock.current) return;
      if (Math.abs(event.deltaY) < 10) return;

      wheelLock.current = true;

      setActive((current) => {
        if (event.deltaY > 0) {
          return (current + 1) % achievements.length;
        }

        return (
          (current - 1 + achievements.length) %
          achievements.length
        );
      });

      unlockTimer = setTimeout(() => {
        wheelLock.current = false;
      }, 700);
    };

    stage.addEventListener("wheel", handleWheelEvent, {
      passive: false,
    });

    return () => {
      stage.removeEventListener("wheel", handleWheelEvent);
      clearTimeout(unlockTimer);
      wheelLock.current = false;
    };
  }, []);

  // TOUCH + MOUSE SWIPE
  const handlePointerDown = (event) => {
    if (event.target.closest("button, .float-object")) return;

    if (event.pointerType === "mouse" && event.button !== 0) return;

    dragStart.current = {
      x: event.clientX,
      y: event.clientY,
    };

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerUp = (event) => {
    if (!dragStart.current) return;

    const deltaX = event.clientX - dragStart.current.x;
    const deltaY = event.clientY - dragStart.current.y;

    dragStart.current = null;

    // HORIZONTAL SWIPE ONLY
    if (
      Math.abs(deltaX) > 45 &&
      Math.abs(deltaX) > Math.abs(deltaY) * 1.2
    ) {
      suppressClickUntil.current = Date.now() + 400;

      if (deltaX < 0) {
        next();
      } else {
        previous();
      }
    }
  };

  const handlePointerCancel = () => {
    dragStart.current = null;
  };

  // KEYBOARD NAVIGATION
  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") next();
    if (event.key === "ArrowLeft") previous();
  };

  return (
    <section
      className="coverflow-section"
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      {/* HEADING */}
      <div className="section-heading">
        <p className="section-eyebrow">ACHIEVEMENTS</p>

        <h1 className="section-title">
          Recognition <span>&amp;</span> Awards
        </h1>

        <p className="section-description">
          Celebrating the diverse accomplishments of our students across
          hackathons, competitions, research, sports, and cultural events.
        </p>
      </div>

      {/* 3D COVERFLOW SLIDER */}
      <div
        className="coverflow-stage"
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
      >
        {achievements.map((item, index) => {
          const offset = getOffset(
            index,
            active,
            achievements.length
          );

          const distance = Math.abs(offset);

          if (distance > 2) return null;

          const isActive = offset === 0;

          return (
            <article
              key={item.category}
              className={`achievement-card ${
                isActive ? "active-card" : ""
              }`}
              style={{
                transform: `
                  translate(-50%, -50%)
                  translateX(${offset * 76}%)
                  translateZ(${-distance * 100}px)
                  rotateY(${offset * -28}deg)
                  scale(${1 - distance * 0.12})
                `,
                opacity: 1 - distance * 0.25,
                zIndex: 10 - distance,
              }}
              onClick={() => {
                if (Date.now() < suppressClickUntil.current) return;
                setActive(index);
              }}
            >
              <img
                src={item.image}
                alt={item.title}
                className="achievement-image"
                draggable="false"
              />

              {/* LEFT ARROW */}
              <button
                className="slider-arrow prev"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  previous();
                }}
                aria-label="Previous achievement"
              >
                ‹
              </button>

              {/* RIGHT ARROW */}
              <button
                className="slider-arrow next"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                aria-label="Next achievement"
              >
                ›
              </button>

              <div className="card-overlay">
                <div className="card-top">
                  <span className="category-label">{item.category}</span>
                  <span>{item.year}</span>
                </div>

                <div className="card-content">
                  <h2>{item.title}</h2>

                  <p className="card-description">
                    {item.description}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <p className="interaction-hint">
        SCROLL · DRAG
      </p>

      {/* MAGAZINE TAB */}
      <div className="magazine-tab">
        <span className="explore-label">EXPLORE MORE</span>
        <span className="magazine-divider"></span>
        <span className="magazine-label">MAGAZINE</span>
        <span className="magazine-arrow">↗</span>
      </div>

      <FloatingElements />
    </section>
  );
}
