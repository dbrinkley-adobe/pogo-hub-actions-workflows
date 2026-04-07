import { ActionButton } from "@react-spectrum/s2";
import { StepCard, type WorkflowStep } from "./StepCard";
import { PromptBar } from "../detail/PromptBar";
import "./WorkflowOverlay.css";

const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: "vector",
    title: "The Vector Foundation",
    description:
      "The system generates a clean 3D vector shape from your input text or SVG, creating a foundational object prepared for advanced texturing.",
    thumbnailUrl: "",
    appIcon: "firefly",
    appLabel: "Edit in app",
  },
  {
    id: "texture",
    title: "Texture Layer",
    description:
      'Firefly applies a dense, crystalline "frost" texture that intelligently wraps around the 3D geometry while maintaining high-resolution detail.',
    thumbnailUrl: "",
    appIcon: "firefly",
    appLabel: "Edit in app",
  },
  {
    id: "scene",
    title: "Scene Integration",
    description:
      "AI composites the textured object into your chosen background, automatically matching the environment's environmental lighting and blue atmospheric glow.",
    thumbnailUrl: "",
    appIcon: "stock",
    appLabel: "Edit in app",
  },
  {
    id: "motion",
    title: "Motion Outcome",
    description:
      'A "Cinematic Zoom" template adds dynamic camera movement and motion blur, producing a professional final render without manual timeline editing.',
    thumbnailUrl: "",
    appIcon: "firefly",
    appLabel: "Edit in app",
  },
];

interface WorkflowOverlayProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  prompt: string;
  uploadedFile: File | null;
}

export function WorkflowOverlay({
  isOpen,
  onToggle,
  onClose,
}: WorkflowOverlayProps) {
  return (
    <div className={`workflow-overlay${isOpen ? " workflow-overlay--open" : ""}`}>
      <button
        className="workflow-overlay-toggle"
        onClick={onToggle}
        aria-label={isOpen ? "Collapse workflow" : "Expand workflow"}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="currentColor"
          className={`workflow-overlay-chevron${isOpen ? " workflow-overlay-chevron--open" : ""}`}
        >
          <path d="M5.3 12.7a1 1 0 0 1 0-1.4l4-4a1 1 0 0 1 1.4 0l4 4a1 1 0 0 1-1.4 1.4L10 9.42l-3.3 3.28a1 1 0 0 1-1.4 0Z" />
        </svg>
      </button>

      <div className="workflow-overlay-content">
        <div className="workflow-overlay-header">
          <h2 className="workflow-overlay-title">Customizable Workflow</h2>
          <ActionButton isQuiet aria-label="Close workflow" onPress={onClose}>
            <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor">
              <path d="M4.3 4.3a1 1 0 0 1 1.4 0L10 8.58l4.3-4.28a1 1 0 1 1 1.4 1.4L11.42 10l4.28 4.3a1 1 0 0 1-1.4 1.4L10 11.42l-4.3 4.28a1 1 0 0 1-1.4-1.4L8.58 10 4.3 5.7a1 1 0 0 1 0-1.4Z" />
            </svg>
          </ActionButton>
        </div>

        <div className="workflow-overlay-steps">
          {WORKFLOW_STEPS.map((step, i) => (
            <div key={step.id} className="workflow-overlay-step-group">
              <StepCard step={step} />
              {i < WORKFLOW_STEPS.length - 1 && (
                <div className="workflow-overlay-connector">
                  <svg width="48" height="2" viewBox="0 0 48 2">
                    <line
                      x1="0"
                      y1="1"
                      x2="48"
                      y2="1"
                      stroke="var(--spectrum-gray-500)"
                      strokeWidth="2"
                      strokeDasharray="6 4"
                    />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="workflow-overlay-prompt">
          <PromptBar
            placeholder="Tell us how you want this workflow to change"
            onSubmit={(val) => console.log("Workflow prompt:", val)}
          />
        </div>
      </div>
    </div>
  );
}
