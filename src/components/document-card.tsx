import React from "react";
import { FileText, Trash2 } from "lucide-react";

import { formatDate } from "@/lib/utils";
import { Document } from "@/types";

import { Button } from "./ui/button";

interface DocumentCardProps {
  document: Document;
  onDelete: (id: string) => void;
}

const DocumentCard = ({ document, onDelete }: DocumentCardProps) => {
  return (
    <div className="group flex items-center gap-3 rounded-lg border p-3 transition-colors cursor-pointer border-border">
      <div className="flex-shrink-0 rounded-md bg-[#6366f1]/10 p-2 text-[#6366f1]">
        <FileText className="h-4 w-4" />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-[13px] font-medium truncate">{document.name}</p>

        <p className="text-[12px] text-muted-foreground">
          {formatDate(document.uploadedAt)}
        </p>
      </div>

      <Button
        variant="ghost"
        size="sm"
        className="opacity-0 group-hover:opacity-100 h-7 w-7 p-0 text-muted-foreground hover:text-destructive transition-opacity"
        onClick={(e) => {
          e.stopPropagation();
          onDelete(document.id);
        }}
      >
        <Trash2 className="h-3.5 w-3.5" />
      </Button>
    </div>
  );
};

export default React.memo(DocumentCard);
