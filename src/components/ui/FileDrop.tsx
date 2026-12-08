"use client";

import { useId, useState } from "react";
import { Icon } from "../Icons";

type Props = { accept: string; multiple?: boolean; onFiles: (files: File[]) => void; title: string; hint: string; buttonLabel: string };

/** Drag-and-drop zone with a keyboard-accessible file picker. */
export default function FileDrop({ accept, multiple = true, onFiles, title, hint, buttonLabel }: Props) {
  const id = useId();
  const [dragging, setDragging] = useState(false);
  const handle = (list: FileList | null) => {
    if (list && list.length > 0) onFiles(Array.from(list));
  };
  return (
    <div
      className="dropzone"
      data-drag={dragging}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        handle(e.dataTransfer.files);
      }}
    >
      <span className="dropzone__icon">
        <Icon name="upload" size={22} />
      </span>
      <p className="dropzone__title">{title}</p>
      <p className="dropzone__hint">{hint}</p>
      <input
        id={id}
        type="file"
        accept={accept}
        multiple={multiple}
        className="peer sr-only"
        onChange={(e) => {
          handle(e.target.files);
          e.target.value = "";
        }}
      />
      <label htmlFor={id} className="btn btn-primary peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand" style={{ marginTop: ".75rem", cursor: "pointer" }}>
        {buttonLabel}
      </label>
    </div>
  );
}
