import React, { useRef } from "react";
import { CheckCircle2, Loader2, Upload, XCircle } from "lucide-react";

import { ACCEPTED_FILE_TYPES } from "@/constants";
import { UploadState } from "@/types";

import { Button } from "./ui/button";
import { Progress } from "./ui/progress";

interface UploadAreaProps {
  state: UploadState;
  progress?: number;
  onFileSelect: (file: File) => void;
}

const UploadArea = ({ state, progress = 0, onFileSelect }: UploadAreaProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();

    if (state === "uploading") return;

    const file = e.dataTransfer.files[0];

    onFileSelect(file);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      onFileSelect(file);
    }
  };

  return (
    <div className="space-y-3">
      <div
        className={`relative rounded-lg border-2 border-dashed p-8 text-center transition-all ${
          state === "dragover"
            ? "border-[#6366f1] bg-[#6366f1]/5"
            : state === "uploading"
              ? "border-border bg-muted/30"
              : state === "success"
                ? "border-green-500 bg-green-50"
                : state === "error"
                  ? "border-red-500 bg-red-50"
                  : "border-border hover:border-[#6366f1]/50 hover:bg-accent/30"
        }`}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={Object.keys(ACCEPTED_FILE_TYPES).join(",")}
          onChange={handleFileInput}
          className="hidden"
        />

        <div className="flex flex-col items-center gap-3">
          {state === "uploading" && (
            <Loader2 className="h-10 w-10 text-[#6366f1] animate-spin" />
          )}

          {state === "success" && (
            <CheckCircle2 className="h-10 w-10 text-green-600" />
          )}

          {state === "error" && <XCircle className="h-10 w-10 text-red-600" />}

          {(state === "idle" || state === "dragover") && (
            <Upload className="h-10 w-10 text-muted-foreground" />
          )}

          <div>
            <p className="text-[14px] font-medium mb-1">
              {state === "uploading" && "Uploading..."}
              {state === "success" && "Upload successful!"}
              {state === "error" && "Upload failed"}

              {(state === "idle" || state === "dragover") &&
                "Drop your document here"}
            </p>

            {(state === "idle" || state === "dragover") && (
              <p className="text-[13px] text-muted-foreground cursor-pointer">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="text-[#6366f1] hover:underline"
                >
                  browse PDF, DOCX, TXT, or MD file.
                </button>
              </p>
            )}
          </div>
        </div>

        {state === "uploading" && (
          <div className="mt-4">
            <Progress value={progress} />
          </div>
        )}
      </div>

      <Button
        size="lg"
        className="w-full"
        onClick={() => fileInputRef.current?.click()}
        disabled={state === "uploading"}
      >
        <Upload className="h-4 w-4" />
        Upload document
      </Button>
    </div>
  );
};

export default React.memo(UploadArea);
