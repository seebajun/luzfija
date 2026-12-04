import { useState } from "react";
import "./BioCard.css";

function BioCard({
  id,
  title,
  meta,
  dropcapLetter,
  media,
  children,
  gif,
  gifAlign = "left",
  defaultExpanded = false,
}) {
  const hasText = Boolean(children);
  const [expanded, setExpanded] = useState(defaultExpanded);

  const toggle = () => {
    if (!hasText) return;
    setExpanded((prev) => !prev);
  };

  const handleKeyDown = (e) => {
    if (!hasText || e.target !== e.currentTarget) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  };

  const interactiveProps = hasText
    ? {
        onClick: toggle,
        onKeyDown: handleKeyDown,
        role: "button",
        tabIndex: 0,
        "aria-expanded": expanded,
      }
    : {};

  return (
    <article
      id={id}
      className={`bio-card${expanded ? " expanded" : ""}${!hasText ? " bio-card-static" : ""}`}
      {...interactiveProps}
    >
      {gif && (
        <img className={`bio-card-gif bio-card-gif-${gifAlign}`} src={gif} alt="" />
      )}
      <h3 className="section-title yellow">{title}</h3>
      {meta && <p className="bio-meta">{meta}</p>}
      {media && (
        <div
          className="bio-media"
          onClick={hasText ? (e) => e.stopPropagation() : undefined}
        >
          {media}
        </div>
      )}
      {hasText && (
        <>
          <p className="bio-text">
            {dropcapLetter && <span className="dropcap">{dropcapLetter}</span>}
            {children}
          </p>
          <span className="bio-expand-hint">
            {expanded ? "▲ CERRAR" : "▼ VER MÁS"}
          </span>
        </>
      )}
    </article>
  );
}

export default BioCard;
