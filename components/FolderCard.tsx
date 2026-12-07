"use client";

import { forwardRef } from "react";

interface FolderCardProps {
  slug: string;
  title: string;
  tagline: string;
  kind: "case-study" | "project";
  image?: string;
  highlight: string;
  stack: string[];
  isOpen: boolean;
  onClick: () => void;
  githubUrl?: string;
}

const FolderCard = forwardRef<HTMLButtonElement, FolderCardProps>(
  function FolderCard(
    {
      slug,
      title,
      tagline,
      kind,
      image,
      highlight,
      stack,
      isOpen,
      onClick,
      githubUrl,
    },
    ref
  ) {
    const isCaseStudy = kind === "case-study";
    
    // Front panel path for clipping
    const frontPanelPath = "M 0 72 Q 0 60 12 60 L 118 60 Q 132 60 142 68 L 150 74 Q 158 80 170 80 L 308 80 Q 320 80 320 92 L 320 208 Q 320 220 308 220 L 12 220 Q 0 220 0 208 Z";

    return (
      <button
        ref={ref}
        type="button"
        aria-expanded={isOpen}
        aria-controls="project-panel"
        aria-label={`${title}, ${tagline}`}
        onClick={onClick}
        className="folder-button"
        data-folder-state={isOpen ? "open" : "closed"}
        style={{
          background: "none",
          border: 0,
          padding: 0,
          margin: 0,
          borderRadius: 0,
          boxShadow: "none",
          appearance: "none",
          color: "inherit",
          font: "inherit",
          textAlign: "inherit",
          width: "100%",
          display: "block",
          cursor: "pointer",
          WebkitTapHighlightColor: "transparent",
        }}
      >
        <div className="folder-wrapper transition-all duration-380 ease-folder">
          <div
            className="folder"
            style={{
              position: "relative",
              width: "100%",
              aspectRatio: "280 / 190",
              isolation: "isolate",
              perspective: "900px",
            }}
          >
            {/* Layer 1: Back panel */}
            <svg
              viewBox="0 0 280 190"
              preserveAspectRatio="none"
              style={{
                position: "absolute",
                inset: 0,
                height: "100%",
                width: "100%",
              }}
              aria-hidden="true"
            >
              <path
                d="M 0 35 Q 0 24 10 24 L 130 24 Q 142 24 149 17 L 162 7 Q 169 0 179 0 L 268 0 Q 280 0 280 10 L 280 180 Q 280 190 268 190 L 10 190 Q 0 190 0 180 Z"
                fill="rgba(255,255,255,0.07)"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {/* Layer 2: Papers */}
            <div style={{ position: "absolute", inset: 0, zIndex: 2 }} aria-hidden="true">
              {/* Paper 1 - Overview */}
              <div
                className="paper paper-1 transition-all duration-380 ease-folder"
                style={{
                  position: "absolute",
                  left: "7%",
                  width: "86%",
                  top: "14%",
                  height: "58%",
                  background: "#2a2540",
                  border: "1px solid rgba(255,255,255,0.14)",
                  borderRadius: "14px",
                  padding: "10px 12px",
                  boxShadow: "0 8px 18px rgba(0,0,0,0.4)",
                  transformOrigin: "bottom center",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--text)"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ opacity: 0.9, flexShrink: 0 }}
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                  <span style={{ fontSize: "0.8125rem", fontWeight: 500, color: "var(--text)" }}>
                    Overview
                  </span>
                </div>
              </div>

              {/* Paper 2 - Stack */}
              <div
                className="paper paper-2 transition-all duration-380 ease-folder"
                style={{
                  position: "absolute",
                  left: "7%",
                  width: "86%",
                  top: "14%",
                  height: "58%",
                  background: "#332d52",
                  border: "1px solid rgba(255,255,255,0.14)",
                  borderRadius: "14px",
                  padding: "10px 12px",
                  boxShadow: "0 8px 18px rgba(0,0,0,0.4)",
                  transformOrigin: "bottom center",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--text)"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ opacity: 0.9, flexShrink: 0 }}
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                    </svg>
                    <span style={{ fontSize: "0.8125rem", fontWeight: 500, color: "var(--text)" }}>
                      Stack
                    </span>
                  </div>
                  <span style={{ fontSize: "0.75rem", color: "var(--muted)" }}>
                    {stack.length} tools
                  </span>
                </div>
              </div>

              {/* Paper 3 - Result */}
              <div
                className="paper paper-3 transition-all duration-380 ease-folder"
                style={{
                  position: "absolute",
                  left: "7%",
                  width: "86%",
                  top: "14%",
                  height: "58%",
                  background: "#3d3660",
                  border: "1px solid rgba(255,255,255,0.14)",
                  borderRadius: "14px",
                  padding: "10px 12px",
                  boxShadow: "0 8px 18px rgba(0,0,0,0.4)",
                  transformOrigin: "bottom center",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--text)"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ opacity: 0.9, flexShrink: 0 }}
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                    </svg>
                    <span style={{ fontSize: "0.8125rem", fontWeight: 500, color: "var(--text)" }}>
                      Result
                    </span>
                  </div>
                  <span 
                    style={{ 
                      fontSize: "0.75rem", 
                      color: "var(--muted)",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      maxWidth: "50%"
                    }}
                  >
                    {highlight}
                  </span>
                </div>
              </div>
            </div>

            {/* Layer 3: Glow */}
            <div
              style={{
                position: "absolute",
                left: "-5%",
                bottom: "-10%",
                width: "70%",
                height: "60%",
                pointerEvents: "none",
                zIndex: 3,
                background: "radial-gradient(closest-side, rgba(185,165,255,0.35), transparent)",
                filter: "blur(8px)",
                opacity: isCaseStudy ? 0.5 : 0.35,
                transition: "opacity 380ms cubic-bezier(0.2, 0.7, 0.2, 1)",
              }}
              aria-hidden="true"
            />

            {/* Layer 4: Front glass panel with clip-path */}
            <div
              className="front-panel transition-all duration-380 ease-folder"
              style={{
                position: "absolute",
                inset: 0,
                zIndex: 4,
                background: "linear-gradient(160deg, rgba(58,52,86,0.92), rgba(30,26,48,0.94) 70%)",
                backdropFilter: "blur(22px) saturate(1.3)",
                WebkitBackdropFilter: "blur(22px) saturate(1.3)",
                clipPath: `path('M 0 63 Q 0 53 10 53 L 103 53 Q 115 53 123 60 L 131 66 Q 138 70 148 70 L 268 70 Q 280 70 280 80 L 280 180 Q 280 190 268 190 L 10 190 Q 0 190 0 180 Z')`,
                transformOrigin: "bottom center",
              }}
            />

            {/* Front panel edges */}
            <svg
              viewBox="0 0 280 190"
              preserveAspectRatio="none"
              style={{
                position: "absolute",
                inset: 0,
                height: "100%",
                width: "100%",
                zIndex: 4,
                pointerEvents: "none",
              }}
              aria-hidden="true"
            >
              <path
                d="M 0 63 Q 0 53 10 53 L 103 53 Q 115 53 123 60 L 131 66 Q 138 70 148 70 L 268 70 Q 280 70 280 80 L 280 180 Q 280 190 268 190 L 10 190 Q 0 190 0 180 Z"
                fill="none"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M 0 64 Q 0 54 10 54 L 103 54 Q 115 54 123 61 L 131 67 Q 138 71 148 71 L 268 71 Q 280 71 280 81 L 280 180 Q 280 190 268 190 L 10 190 Q 0 190 0 180 Z"
                fill="none"
                stroke="rgba(255,255,255,0.10)"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {/* Focus outline (only visible on :focus-visible) */}
            <svg
              viewBox="0 0 280 190"
              preserveAspectRatio="none"
              className="focus-outline"
              style={{
                position: "absolute",
                inset: 0,
                height: "100%",
                width: "100%",
                zIndex: 6,
                pointerEvents: "none",
                opacity: 0,
                transition: "opacity 200ms",
              }}
              aria-hidden="true"
            >
              <path
                d="M 0 63 Q 0 53 10 53 L 103 53 Q 115 53 123 60 L 131 66 Q 138 70 148 70 L 268 70 Q 280 70 280 80 L 280 180 Q 280 190 268 190 L 10 190 Q 0 190 0 180 Z"
                fill="none"
                stroke="var(--lavender)"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {/* Layer 5: Front content */}
            <div style={{ position: "absolute", inset: 0, zIndex: 5, pointerEvents: "none" }}>
              {/* GitHub link icon (top-right, visible on hover) */}
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="github-link"
                  style={{
                    position: "absolute",
                    top: "10%",
                    right: "7%",
                    width: "32px",
                    height: "32px",
                    borderRadius: "8px",
                    background: "rgba(255,255,255,0.1)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255,255,255,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: 0,
                    transform: "translateY(-4px)",
                    transition: "all 300ms cubic-bezier(0.2, 0.7, 0.2, 1)",
                    pointerEvents: "auto",
                  }}
                  aria-label={`View ${title} on GitHub`}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    style={{ color: "var(--text)" }}
                  >
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>
              )}
              
              {/* Title and tagline */}
              <div style={{ position: "absolute", left: "8%", bottom: "16%", maxWidth: "65%" }}>
                <h3 className="display" style={{ fontSize: "1.125rem", fontWeight: 500, color: "var(--text)", lineHeight: 1.2, marginBottom: "4px" }}>
                  {title}
                </h3>
                <p style={{ fontSize: "0.75rem", color: "var(--muted)", lineHeight: 1.3 }}>
                  {tagline}
                </p>
              </div>

              {/* Button */}
              <div
                style={{
                  position: "absolute",
                  right: "7%",
                  bottom: "12%",
                  width: "36px",
                  height: "36px",
                  borderRadius: "10px",
                  background: "var(--lavender)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 200ms",
                }}
                aria-hidden="true"
              >
                {isOpen ? (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--ink)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                ) : (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--ink)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                )}
              </div>
            </div>
          </div>
        </div>
      </button>
    );
  }
);

export default FolderCard;
