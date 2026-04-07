import { ActionButton } from "@react-spectrum/s2";
import "./StepCard.css";

export interface WorkflowStep {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  appIcon?: "firefly" | "photoshop" | "stock";
  appLabel?: string;
}

interface StepCardProps {
  step: WorkflowStep;
}

const APP_COLORS: Record<string, string> = {
  firefly: "#FF6B2B",
  photoshop: "#31A8FF",
  stock: "#44C662",
};

export function StepCard({ step }: StepCardProps) {
  return (
    <div className="step-card">
      <div className="step-card-thumb-wrap">
        {step.thumbnailUrl ? (
          <img
            src={step.thumbnailUrl}
            alt={step.title}
            className="step-card-thumb"
          />
        ) : (
          <div className="step-card-thumb step-card-thumb--placeholder" />
        )}
      </div>
      <div className="step-card-body">
        <h3 className="step-card-title">{step.title}</h3>
        <p className="step-card-description">{step.description}</p>
      </div>
      <div className="step-card-actions">
        <ActionButton isQuiet aria-label="Edit" size="S">
          <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
            <path d="M14.8 2.2a2.5 2.5 0 0 1 3.5 3.5L7.1 16.9l-4.6 1.1 1.1-4.6L14.8 2.2Z" />
          </svg>
        </ActionButton>
        <ActionButton isQuiet aria-label="Download" size="S">
          <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 2a1 1 0 0 1 1 1v8.6l2.3-2.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L9 11.6V3a1 1 0 0 1 1-1ZM3 14a1 1 0 0 1 2 0v2h10v-2a1 1 0 1 1 2 0v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3Z" />
          </svg>
        </ActionButton>
        <ActionButton isQuiet aria-label="Delete" size="S">
          <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
            <path d="M7 2h6v1h4v2H3V3h4V2Zm-3 5h12l-1 11H5L4 7Zm3 2v7h1V9H7Zm3 0v7h1V9h-1Zm3 0v7h1V9h-1Z" />
          </svg>
        </ActionButton>
        {step.appLabel && (
          <button className="step-card-app-btn">
            <span
              className="step-card-app-dot"
              style={{ background: APP_COLORS[step.appIcon ?? "firefly"] }}
            />
            <span>{step.appLabel}</span>
          </button>
        )}
      </div>
    </div>
  );
}
