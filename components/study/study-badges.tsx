import React from "react";
import { QuestionOrigin, QuestionPriority } from "../../types/study";

export function PriorityBadge({ priority }: { priority: QuestionPriority }) {
  const tone =
    priority === "Very Important"
      ? "st-badge-very-imp"
      : priority === "Important"
      ? "st-badge-imp"
      : "st-badge-add";

  return <span className={`st-badge ${tone}`}>{priority}</span>;
}

export function OriginBadge({
  origin,
  year,
}: {
  origin: QuestionOrigin;
  year?: string;
}) {
  const tone =
    origin === "Actual PYQ"
      ? "st-badge-pyq"
      : origin === "Predicted"
      ? "st-badge-pred"
      : "st-badge-prac";

  return (
    <span className={`st-badge ${tone}`}>
      {origin}
      {year ? ` · ${year}` : ""}
    </span>
  );
}

export function MarksBadge({ marks }: { marks: number }) {
  return <span className="st-badge st-badge-marks">{marks} Marks</span>;
}

