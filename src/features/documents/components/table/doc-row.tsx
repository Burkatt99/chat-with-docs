import React from "react";
import { FileText, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { formatDate, formatFileSize } from "@/lib/utils";
import { Document } from "@/types";

interface DocRowProps {
  doc: Document;
  index: number;
  documentsLength: number;
  handleDeleteDocument: (id: string) => Promise<void>;
}

const DocRow = (props: DocRowProps) => {
  const { doc, documentsLength, index, handleDeleteDocument } = props;
  const { id, name, size, uploadedAt, status } = doc;

  return (
    <tr
      className={`group hover:bg-accent/30 transition-colors ${
        index !== documentsLength - 1 ? "border-b border-border" : ""
      }`}
    >
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0 rounded-md bg-[#6366f1]/10 p-2 text-[#6366f1]">
            <FileText className="h-4 w-4" />
          </div>

          <span className="text-[14px] font-medium">{name}</span>
        </div>
      </td>

      <td className="px-6 py-4 text-[14px] text-muted-foreground">
        {formatFileSize(size)}
      </td>

      <td className="px-6 py-4 text-[14px] text-muted-foreground">
        {formatDate(uploadedAt)}
      </td>

      <td className="px-6 py-4">
        <span
          className={`inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium ${
            status === "indexed"
              ? "bg-green-100 text-green-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {status === "indexed" ? "Indexed" : "Processing"}
        </span>
      </td>

      <td className="px-6 py-4">
        <div className="flex items-center justify-end gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="opacity-0 group-hover:opacity-100 h-7 w-7 p-0 text-muted-foreground hover:text-destructive transition-opacity"
            onClick={() => handleDeleteDocument(id)}
          >
        <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </td>
    </tr>
  );
};

export default React.memo(DocRow);
