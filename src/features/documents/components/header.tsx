import React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, Upload, X } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import UploadArea from "@/components/upload-area";
import { useUpload } from "@/hooks/use-upload";

interface HeaderProps {
  documentsLength: number;
  onAddDocument: (
    documentId: string,
    fileName: string,
    chunkCount: number,
  ) => void;
}

const Header = (props: HeaderProps) => {
  const { documentsLength, onAddDocument } = props;
  const { uploadState, progress, showUpload, setShowUpload, handleUpload } =
    useUpload({
      onSuccess: onAddDocument,
    });

  const handleOpenChange = (open: boolean) => {
    if (uploadState === "uploading") return;

    setShowUpload(open);
  };

  return (
    <div className="border-b border-border bg-background sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4" />
                Back to Chat
              </Button>
            </Link>

            <div className="h-6 w-px bg-border" />

            <div>
              <h1 className="text-[18px] font-semibold">Documents</h1>

              <p className="text-[13px] text-muted-foreground">
                {documentsLength} total documents
              </p>
            </div>
          </div>

          <Dialog.Root open={showUpload} onOpenChange={handleOpenChange}>
            <Dialog.Trigger asChild>
              <Button>
                <Upload className="h-4 w-4" />
                Upload Document
              </Button>
            </Dialog.Trigger>

            <Dialog.Portal>
              <Dialog.Overlay
                className="fixed inset-0 bg-black/40 z-40 data-[state=open]:animate-in 
                data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0"
              />

              <Dialog.Content
                className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full 
                max-w-md bg-background rounded-xl border border-border shadow-lg p-6 data-[state=open]:animate-in 
                data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0
                data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95"
              >
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <Dialog.Title className="text-[16px] font-semibold">
                      Upload Document
                    </Dialog.Title>

                    <Dialog.Description className="text-[13px] text-muted-foreground mt-0.5">
                      Add a new document to your library.
                    </Dialog.Description>
                  </div>

                  <Dialog.Close asChild>
                    <button
                      disabled={uploadState === "uploading"}
                      className="rounded-md p-1 text-muted-foreground hover:text-foreground 
                      hover:bg-accent transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </Dialog.Close>
                </div>

                <UploadArea
                  state={uploadState}
                  progress={progress}
                  onFileSelect={handleUpload}
                />
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </div>
  );
};

export default React.memo(Header);
