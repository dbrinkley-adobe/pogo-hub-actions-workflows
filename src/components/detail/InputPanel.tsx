import { ActionButton, Badge } from "@react-spectrum/s2";
import { Link } from "react-router-dom";
import { UploadZone } from "./UploadZone";
import { PromptBar } from "./PromptBar";
import { QuickStyles } from "./QuickStyles";
import "./InputPanel.css";

interface InputPanelProps {
  title: string;
  description: string;
  onFileSelected: (file: File) => void;
  onPromptSubmit: (prompt: string) => void;
  isGenerating: boolean;
}

const STYLE_PRESETS = [
  { id: "polished", label: "Polished chrome", thumbnail: "" },
  { id: "dirty", label: "Dirty chrome", thumbnail: "" },
  { id: "rainbow", label: "Rainbow chrome", thumbnail: "" },
  { id: "rustic", label: "Rustic metal", thumbnail: "" },
];

export function InputPanel({
  title,
  description,
  onFileSelected,
  onPromptSubmit,
  isGenerating,
}: InputPanelProps) {
  return (
    <div className="input-panel">
      <div className="input-panel-header">
        <nav className="input-panel-breadcrumb">
          <Link to="/workflows" className="input-panel-breadcrumb-link">
            Workflows
          </Link>
          <span className="input-panel-breadcrumb-sep">&gt;</span>
          <span className="input-panel-breadcrumb-current">{title}</span>
        </nav>
        <Badge variant="informative" size="S">
          No credit card required
        </Badge>
      </div>

      <div className="input-panel-title-row">
        <h1 className="input-panel-title">{title}</h1>
        <div className="input-panel-actions">
          <ActionButton isQuiet aria-label="Favorite">
            <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10 17.4c-.3 0-.5-.1-.7-.3C8.5 16.3 2 10.7 2 6.5 2 4 4 2 6.5 2c1.5 0 2.8.7 3.5 1.8C10.7 2.7 12 2 13.5 2 16 2 18 4 18 6.5c0 4.2-6.5 9.8-7.3 10.6-.2.2-.4.3-.7.3Z" />
            </svg>
          </ActionButton>
          <ActionButton isQuiet aria-label="Share link">
            <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor">
              <path d="M8.2 12.5a1 1 0 0 1-.7-.3 4.5 4.5 0 0 1 0-6.4l3-3a4.5 4.5 0 0 1 6.4 6.4l-1.5 1.5a1 1 0 0 1-1.4-1.4l1.5-1.5a2.5 2.5 0 0 0-3.5-3.5l-3 3a2.5 2.5 0 0 0 0 3.5 1 1 0 0 1-.8 1.7Zm3.6-1a1 1 0 0 0-1.4-1.4 2.5 2.5 0 0 1-3.5 0l-3-3a2.5 2.5 0 0 1 3.5-3.5" />
            </svg>
          </ActionButton>
        </div>
      </div>

      <p className="input-panel-description">{description}</p>

      <UploadZone onFileSelected={onFileSelected} />

      <PromptBar
        onSubmit={onPromptSubmit}
        placeholder="Add a prompt"
        disabled={isGenerating}
      />

      <QuickStyles
        presets={STYLE_PRESETS}
        selectedId={null}
        onSelect={() => {}}
      />

      <p className="input-panel-terms">
        By uploading your image or video, you agree to the Adobe{" "}
        <a href="https://www.adobe.com/legal/terms.html" target="_blank" rel="noopener noreferrer">
          Terms of Use
        </a>{" "}
        and{" "}
        <a href="https://www.adobe.com/privacy.html" target="_blank" rel="noopener noreferrer">
          Privacy Policy
        </a>
        .
      </p>
    </div>
  );
}
