"use client";

import React, { useEffect, useState } from "react";
import { StudyDiagramId } from "../../types/study";
import { Maximize2, X } from "../icons";

interface StudyDiagramProps {
  id: StudyDiagramId;
  title: string;
  caption?: string;
}

const DIAGRAM_IMAGE_MAP: Record<StudyDiagramId, string> = {
  "complexity-pipeline": "/study/bcs503/complexity-pipeline.png",
  "asymptotic-bounds": "/study/bcs503/asymptotic-bounds.png",
  "master-theorem-flow": "/study/bcs503/master-theorem-flow.png",
  "quicksort-trees": "/study/bcs503/quicksort-trees.png",
  "mergesort-pyq-tree": "/study/bcs503/mergesort-pyq-tree.png",
  "max-heap-mapping": "/study/bcs503/max-heap-mapping.png",
  "decision-tree-lower-bound": "/study/bcs503/decision-tree-lower-bound.png",
  "counting-sort-pipeline": "/study/bcs503/counting-sort-pipeline.png",
  "radix-sort-passes": "/study/bcs503/radix-sort-passes.png",
};

/**
 * Displays verified high-resolution dark-mode diagram images with click-to-zoom lightbox.
 */
export function StudyDiagram({ id, title, caption }: StudyDiagramProps) {
  const [zoomOpen, setZoomOpen] = useState(false);
  const src = DIAGRAM_IMAGE_MAP[id];

  useEffect(() => {
    if (!zoomOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [zoomOpen]);

  return (
    <>
      <figure className="st-diagram-card">
        <div className="st-diagram-head">
          <div className="st-diagram-head-left">
            <span className="st-diagram-badge">Exam Diagram</span>
            <strong>{title}</strong>
          </div>
          <button
            type="button"
            className="st-zoom-btn"
            onClick={() => setZoomOpen(true)}
          >
            <Maximize2 size={13} />
            <span>Full View</span>
          </button>
        </div>

        <button
          type="button"
          className="st-diagram-img-btn"
          onClick={() => setZoomOpen(true)}
          aria-label={`Open full view of ${title}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={title}
            className="st-diagram-img"
            loading="lazy"
          />
        </button>

        {caption && <figcaption className="st-diagram-caption">{caption}</figcaption>}
      </figure>

      {zoomOpen && (
        <div
          className="st-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={title}
          onClick={() => setZoomOpen(false)}
        >
          <div className="st-lightbox-bar" onClick={(e) => e.stopPropagation()}>
            <strong>{title}</strong>
            <button
              type="button"
              className="st-btn st-btn-ghost"
              onClick={() => setZoomOpen(false)}
            >
              <X size={16} />
              <span>Close</span>
            </button>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={title}
            className="st-lightbox-img"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
