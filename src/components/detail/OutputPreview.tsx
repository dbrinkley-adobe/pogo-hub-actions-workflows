import { ActionButton, Button } from "@react-spectrum/s2";
import "./OutputPreview.css";

interface OutputPreviewProps {
  imageUrl: string | null;
  isGenerating: boolean;
  onDone: () => void;
}

export function OutputPreview({ imageUrl, isGenerating, onDone }: OutputPreviewProps) {
  return (
    <div className="output-preview">
      {isGenerating && (
        <div className="output-preview-loading">
          <div className="output-preview-spinner" />
          <span>Generating...</span>
        </div>
      )}
      {imageUrl && !isGenerating && (
        <>
          <img
            src={imageUrl}
            alt="Generated result"
            className="output-preview-image"
          />
          <div className="output-preview-toolbar">
            <div className="output-preview-toolbar-left">
              <ActionButton isQuiet aria-label="Play">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M5 3.5v13l11-6.5L5 3.5Z" />
                </svg>
              </ActionButton>
              <ActionButton isQuiet aria-label="Screenshot">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M3 5h2l1-2h8l1 2h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm7 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
                </svg>
              </ActionButton>
              <ActionButton isQuiet aria-label="Zoom in">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M8.5 3a5.5 5.5 0 0 1 4.38 8.82l4.65 4.65a1 1 0 0 1-1.42 1.42l-4.65-4.65A5.5 5.5 0 1 1 8.5 3Zm0 2a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7ZM8 7h1v1.5h1.5v1H9V11H8V9.5H6.5v-1H8V7Z" />
                </svg>
              </ActionButton>
              <ActionButton isQuiet aria-label="Fullscreen">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M3 3h5v2H5v3H3V3Zm9 0h5v5h-2V5h-3V3ZM3 12h2v3h3v2H3v-5Zm12 3v-3h2v5h-5v-2h3Z" />
                </svg>
              </ActionButton>
            </div>
            <div className="output-preview-toolbar-right">
              <ActionButton isQuiet aria-label="Undo">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M8.7 4.3a1 1 0 0 0-1.4 0l-4 4a1 1 0 0 0 0 1.4l4 4a1 1 0 0 0 1.4-1.4L6.42 10H13a3 3 0 0 1 0 6h-1a1 1 0 1 0 0 2h1a5 5 0 0 0 0-10H6.42l2.28-2.3a1 1 0 0 0 0-1.4Z" />
                </svg>
              </ActionButton>
              <ActionButton isQuiet aria-label="Redo">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M11.3 4.3a1 1 0 0 1 1.4 0l4 4a1 1 0 0 1 0 1.4l-4 4a1 1 0 0 1-1.4-1.4L13.58 10H7a3 3 0 0 0 0 6h1a1 1 0 1 1 0 2H7a5 5 0 0 1 0-10h6.58l-2.28-2.3a1 1 0 0 1 0-1.4Z" />
                </svg>
              </ActionButton>
              <Button variant="accent" onPress={onDone}>
                Done
              </Button>
            </div>
          </div>
        </>
      )}
      {!imageUrl && !isGenerating && (
        <div className="output-preview-empty">
          <svg width="48" height="48" viewBox="0 0 20 20" fill="currentColor" opacity={0.3}>
            <path d="M17.5 3h-15A1.5 1.5 0 0 0 1 4.5v11A1.5 1.5 0 0 0 2.5 17h15a1.5 1.5 0 0 0 1.5-1.5v-11A1.5 1.5 0 0 0 17.5 3Z" />
          </svg>
          <span>Upload an image and add a prompt to get started</span>
        </div>
      )}
    </div>
  );
}
