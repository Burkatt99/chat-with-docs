import React from "react";
import { FileStack } from "lucide-react";
import Link from "next/link";

import DocumentCard from "@/components/document-card";
import Loader from "@/components/loader";
import { Button } from "@/components/ui/button";
import UploadArea from "@/components/upload-area";
import { useUpload } from "@/hooks/use-upload";
import { Document } from "@/types";

import Header from "./header";

interface LeftSidebarProps {
  documents: Document[];
  isLoading: boolean;
  deleteDocument: (id: string) => Promise<void>;
  onAddDocument: (
    documentId: string,
    fileName: string,
    chunkCount: number,
  ) => void;
}

const LeftSidebar = (props: LeftSidebarProps) => {
  const { documents, isLoading, deleteDocument, onAddDocument } = props;
  const { uploadState, progress, handleUpload } = useUpload({
    onSuccess: onAddDocument,
  });

  return (
    <div className="w-[280px] border-r border-border bg-background flex flex-col">
      <Header documentsLength={documents.length} />

      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {isLoading ? (
          <Loader />
        ) : (
          documents.map((doc) => (
            <DocumentCard
              key={doc.id}
              document={doc}
              onDelete={deleteDocument}
            />
          ))
        )}
      </div>

      <div className="p-4 border-t border-border">
        <UploadArea
          state={uploadState}
          progress={progress}
          onFileSelect={handleUpload}
        />
      </div>

      <div className="p-4 border-t border-border">
        <Link href="/documents">
          <Button variant="ghost" className="w-full justify-start">
            <FileStack className="h-4 w-4" />
            View All Documents
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default React.memo(LeftSidebar);
