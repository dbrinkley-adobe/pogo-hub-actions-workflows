import { ActionButton } from "@react-spectrum/s2";
import "./QuickStyles.css";

interface StylePreset {
  id: string;
  label: string;
  thumbnail: string;
}

interface QuickStylesProps {
  presets: StylePreset[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function QuickStyles({ presets, selectedId, onSelect }: QuickStylesProps) {
  return (
    <div className="quick-styles">
      <div className="quick-styles-header">
        <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
          <circle cx="6" cy="6" r="4" />
          <circle cx="14" cy="6" r="4" />
          <circle cx="10" cy="14" r="4" />
        </svg>
        <span className="quick-styles-title">Quick styles</span>
      </div>
      <div className="quick-styles-track">
        <div className="quick-styles-scroll">
          {presets.map((preset) => (
            <button
              key={preset.id}
              className={`quick-styles-item${
                selectedId === preset.id ? " quick-styles-item--selected" : ""
              }`}
              onClick={() => onSelect(preset.id)}
            >
              <img
                src={preset.thumbnail}
                alt={preset.label}
                className="quick-styles-thumb"
              />
              <span className="quick-styles-label">{preset.label}</span>
            </button>
          ))}
        </div>
        <ActionButton
          aria-label="Show more styles"
          isQuiet
          UNSAFE_className="quick-styles-arrow"
        >
          <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
            <path d="M7.3 4.3a1 1 0 0 1 1.4 0l5 5a1 1 0 0 1 0 1.4l-5 5a1 1 0 0 1-1.4-1.4L11.58 10 7.3 5.7a1 1 0 0 1 0-1.4Z" />
          </svg>
        </ActionButton>
      </div>
    </div>
  );
}
