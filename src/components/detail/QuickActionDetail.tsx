import { useState, useCallback } from "react";
import { InputPanel } from "./InputPanel";
import { OutputPreview } from "./OutputPreview";
import { WorkflowOverlay } from "../workflow/WorkflowOverlay";
import useIMS from "../../contexts/useIMS";
import "./QuickActionDetail.css";

export function QuickActionDetail() {
  const ims = useIMS();

  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [prompt, setPrompt] = useState("");
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isWorkflowOpen, setIsWorkflowOpen] = useState(false);

  const handleFileSelected = useCallback((file: File) => {
    setUploadedFile(file);
    const url = URL.createObjectURL(file);
    setGeneratedImageUrl(url);
  }, []);

  const handlePromptSubmit = useCallback(
    async (newPrompt: string) => {
      setPrompt(newPrompt);
      setIsGenerating(true);

      try {
        const { firefly } = await import("@adtech/protopack-services-all");
        const result = await firefly.generateV4(
          newPrompt,
          ims.tokenData?.token ?? "",
          ims.adobeid.client_id
        );
        const imageUrl = result?.outputs?.[0]?.image?.presignedUrl;
        if (imageUrl) {
          setGeneratedImageUrl(imageUrl);
        }
      } catch (err) {
        console.error("Firefly generation failed:", err);
      } finally {
        setIsGenerating(false);
      }
    },
    [ims]
  );

  const handleDone = useCallback(() => {
    setIsWorkflowOpen(true);
  }, []);

  return (
    <div className="quick-action-detail">
      <div className="quick-action-detail-panels">
        <div className="quick-action-detail-left">
          <InputPanel
            title="Chromify"
            description="Use AI to extract certain objects from your photo or delete unwanted elements. Seamlessly fill in the background and edit certain aspects of your object using styles."
            onFileSelected={handleFileSelected}
            onPromptSubmit={handlePromptSubmit}
            isGenerating={isGenerating}
          />
        </div>
        <div className="quick-action-detail-right">
          <OutputPreview
            imageUrl={generatedImageUrl}
            isGenerating={isGenerating}
            onDone={handleDone}
          />
        </div>
      </div>

      <WorkflowOverlay
        isOpen={isWorkflowOpen}
        onToggle={() => setIsWorkflowOpen(!isWorkflowOpen)}
        onClose={() => setIsWorkflowOpen(false)}
        prompt={prompt}
        uploadedFile={uploadedFile}
      />
    </div>
  );
}
