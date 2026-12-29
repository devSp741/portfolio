"use client";

import { useRef, useState } from "react";
import { Compass, FileJson, Route, ShieldCheck, Upload } from "../../icons";

interface TimelineUploaderProps {
  isParsing: boolean;
  errorMessage: string | null;
  onFileSelected: (file: File) => void;
  onLoadSample: () => void;
}

/**
 * Privacy-first JSON file uploader for Google Maps Timeline.json and Takeout exports.
 */
export function TimelineUploader({
  isParsing,
  errorMessage,
  onFileSelected,
  onLoadSample,
}: TimelineUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    onFileSelected(files[0]);
  };

  return (
    <section className="tl-upload-stage">
      <div className="tl-hero-head">
        <div className="tl-kicker">
          <Route size={13} aria-hidden="true" />
          <span>Developer Tools · Location History Inspector</span>
        </div>
        <h1 className="tl-hero-title">
          Google Timeline <span>Explorer</span>
        </h1>
        <p className="tl-hero-desc">
          Upload your Google Maps <code>Timeline.json</code> or Takeout Location History to inspect daily routes, exact minute-by-minute locations, transport modes, monthly/yearly reports, and multi-day trips on an interactive map.
        </p>
      </div>

      <div
        className={`tl-dropzone${isDragging ? " dragging" : ""}${isParsing ? " busy" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".json,application/json"
          className="tl-hidden-input"
          onChange={(e) => handleFiles(e.target.files)}
          aria-label="Upload Timeline JSON file"
        />

        <div className="tl-drop-icon" aria-hidden="true">
          {isParsing ? <span className="tl-spinner" /> : <FileJson size={26} />}
        </div>

        <h2>
          {isParsing ? "Parsing Timeline Data..." : "Drop your Timeline.json file here"}
        </h2>
        <p>
          Supports Google Maps on-device <code>Timeline.json</code> (20MB+ ready) &amp; classic Google Takeout <code>Records / Location History JSON</code>.
        </p>

        <div className="tl-drop-actions">
          <button
            type="button"
            disabled={isParsing}
            onClick={() => inputRef.current?.click()}
            className="btn btn-primary"
          >
            <Upload size={14} aria-hidden="true" />
            <span>{isParsing ? "Processing..." : "Select JSON File"}</span>
          </button>

          <button
            type="button"
            disabled={isParsing}
            onClick={onLoadSample}
            className="btn btn-outline"
          >
            <Compass size={14} aria-hidden="true" />
            <span>Load Sample Trip</span>
          </button>
        </div>

        {errorMessage && (
          <div className="tl-upload-error" role="alert">
            {errorMessage}
          </div>
        )}
      </div>

      <div className="tl-privacy-grid">
        <div className="tl-info-tile">
          <ShieldCheck size={16} className="tl-tile-icon ok" aria-hidden="true" />
          <div>
            <strong>100% Client-Side Privacy</strong>
            <p>Your JSON file is parsed locally inside your browser — nothing is ever uploaded to any server or database.</p>
          </div>
        </div>

        <div className="tl-info-tile">
          <Route size={16} className="tl-tile-icon accent" aria-hidden="true" />
          <div>
            <strong>How to Export Timeline.json</strong>
            <p>On your phone, open Settings &rarr; Location &rarr; Location Services &rarr; Timeline &rarr; <strong>Export Timeline data</strong> to save the JSON file.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

