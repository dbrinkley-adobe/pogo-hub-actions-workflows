import { useState } from "react";
import { Button } from "@react-spectrum/s2";
import "./PromptBar.css";

interface PromptBarProps {
  onSubmit: (prompt: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

export function PromptBar({
  onSubmit,
  placeholder = "Add a prompt",
  disabled = false,
}: PromptBarProps) {
  const [value, setValue] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  const handleSubmit = () => {
    if (value.trim()) {
      onSubmit(value.trim());
    }
  };

  if (!isEditing) {
    return (
      <div className="prompt-bar">
        <button
          className="prompt-bar-trigger"
          onClick={() => setIsEditing(true)}
          disabled={disabled}
        >
          <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 3a1 1 0 0 1 1 1v5h5a1 1 0 1 1 0 2h-5v5a1 1 0 1 1-2 0v-5H4a1 1 0 1 1 0-2h5V4a1 1 0 0 1 1-1Z" />
          </svg>
          {placeholder}
        </button>
        <Button variant="secondary" isDisabled={disabled} onPress={() => setIsEditing(true)}>
          Edit
        </Button>
      </div>
    );
  }

  return (
    <div className="prompt-bar prompt-bar--editing">
      <input
        className="prompt-bar-input"
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        autoFocus
      />
      <Button variant="accent" onPress={handleSubmit} isDisabled={!value.trim()}>
        Generate
      </Button>
    </div>
  );
}
