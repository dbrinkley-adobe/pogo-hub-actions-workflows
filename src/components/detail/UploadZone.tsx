import { useCallback, useRef, useState } from "react";
import { Button } from "@react-spectrum/s2";
import "./UploadZone.css";

interface UploadZoneProps {
  onFileSelected: (file: File) => void;
}

export function UploadZone({ onFileSelected }: UploadZoneProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    (file: File) => {
      const validTypes = ["image/jpeg", "image/png", "image/webp"];
      if (validTypes.includes(file.type) && file.size <= 100 * 1024 * 1024) {
        onFileSelected(file);
      }
    },
    [onFileSelected]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragOver(false);
  }, []);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  return (
    <div
      className={`upload-zone${isDragOver ? " upload-zone--drag-over" : ""}`}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp"
        className="upload-zone-input"
        onChange={handleInputChange}
      />
      <svg
        width="32"
        height="32"
        viewBox="0 0 20 20"
        fill="currentColor"
        className="upload-zone-icon"
      >
        <path d="M17.5 3h-15A1.5 1.5 0 0 0 1 4.5v11A1.5 1.5 0 0 0 2.5 17h15a1.5 1.5 0 0 0 1.5-1.5v-11A1.5 1.5 0 0 0 17.5 3ZM2.5 4h15a.5.5 0 0 1 .5.5v7.863l-3.3-3.3a1.154 1.154 0 0 0-1.633.03L9.5 13.228l-2.1-2.1a1.153 1.153 0 0 0-1.633.03L2 14.793V4.5a.5.5 0 0 1 .5-.5ZM7 9a1.5 1.5 0 1 0-1.5-1.5A1.5 1.5 0 0 0 7 9Z" />
      </svg>
      <Button
        variant="accent"
        onPress={() => inputRef.current?.click()}
      >
        Upload your image
      </Button>
      <span className="upload-zone-hint">Or drag and drop here</span>
      <span className="upload-zone-formats">
        File must be JPEG (JPG), PNG, or WEBP and up to 100MB.
      </span>
    </div>
  );
}
