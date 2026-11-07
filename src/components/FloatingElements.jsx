
import { useRef } from "react";
import "./FloatingElements.css";

export default function FloatingElements() {
  const dragRef = useRef(null);

  const handlePointerDown = (e) => {
    const element = e.target.closest(".float-object");
    if (!element) return;

    e.preventDefault();
    e.stopPropagation();

    const parent = e.currentTarget;
    const parentRect = parent.getBoundingClientRect();
    const rect = element.getBoundingClientRect();

    dragRef.current = {
      element,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      left: rect.left - parentRect.left,
      top: rect.top - parentRect.top,
    };

    
    element.style.left = `${dragRef.current.left}px`;
    element.style.top = `${dragRef.current.top}px`;
    element.style.right = "auto";
    element.style.bottom = "auto";

    element.classList.add("is-dragging");
    element.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;

    e.preventDefault();

    drag.element.style.left =
      `${drag.left + e.clientX - drag.startX}px`;

    drag.element.style.top =
      `${drag.top + e.clientY - drag.startY}px`;
  };

  const handlePointerUp = (e) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;

    drag.element.classList.remove("is-dragging");

    if (drag.element.hasPointerCapture(e.pointerId)) {
      drag.element.releasePointerCapture(e.pointerId);
    }

    dragRef.current = null;
  };

  return (
    <div
      className="floating-elements"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <div className="float-object chrome-sphere sphere-one" />
      <div className="float-object chrome-sphere sphere-two" />
      <div className="float-object chrome-sphere sphere-three" />

      <div className="float-object chrome-star star-one">✦</div>
      <div className="float-object chrome-star star-two">✧</div>
      <div className="float-object chrome-star star-three">✦</div>

      <div className="float-object orbit orbit-one" />
      <div className="float-object orbit orbit-two" />

      <div className="float-object glass-cube cube-one" />
      <div className="float-object glass-cube cube-two" />

      <div className="float-object particle particle-one" />
      <div className="float-object particle particle-two" />
      <div className="float-object particle particle-three" />
    </div>
  );
}
