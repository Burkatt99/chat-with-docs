import { useState } from "react";

import { ACCEPTED_FILE_TYPES, MAX_SIZE } from "@/constants";
import { documentsApi } from "@/lib/api";
import type { UploadState } from "@/types";

interface UseUploadProps {
  onSuccess?: (
    documentId: string,
    fileName: string,
    fileSize: number,
    chunkCount: number,
  ) => void;
  onError?: (message: string) => void;
}

interface UseUploadReturn {
  uploadState: UploadState;
  progress: number;
  showUpload: boolean;
  setShowUpload: (show: boolean) => void;
  handleUpload: (file: File) => Promise<void>;
  resetUpload: () => void;
}

export const useUpload = (props: UseUploadProps = {}): UseUploadReturn => {
  const { onSuccess, onError } = props;
  const [uploadState, setUploadState] = useState<UploadState>("idle");
  const [progress, setProgress] = useState(0);
  const [showUpload, setShowUpload] = useState(false);

  const resetUpload = () => {
    setUploadState("idle");
    setProgress(0);
  };

  const handleUpload = async (file: File) => {
    if (!Object.keys(ACCEPTED_FILE_TYPES).includes(file.type)) {
      setUploadState("error");
      onError?.("Unsupported file format");

      return;
    }

    if (file.size > MAX_SIZE) {
      setUploadState("error");
      onError?.("File size exceeds the maximum limit of 10MB");

      return;
    }

    try {
      setUploadState("uploading");

      const progressInterval = setInterval(() => {
        setProgress((prev: number) => {
          if (prev >= 90) {
            clearInterval(progressInterval);

            return 90;
          }

          return prev + 10;
        });
      }, 200);

      const data = await documentsApi.upload(file);

      clearInterval(progressInterval);
      setProgress(100);
      setUploadState("success");
      onSuccess?.(data.documentId, file.name, data.chunkCount, data.fileSize);

      setTimeout(() => {
        resetUpload();
        setShowUpload(false);
      }, 2000);
    } catch (error) {
      setUploadState("error");
      onError?.(
        error instanceof Error ? error.message : "Error uploading file",
      );

      setTimeout(resetUpload, 3000);
    }
  };

  return {
    uploadState,
    progress,
    showUpload,
    setShowUpload,
    handleUpload,
    resetUpload,
  };
};
