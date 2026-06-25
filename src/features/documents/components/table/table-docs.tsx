import React from "react";

import { Card } from "@/components/ui/card";
import { Document } from "@/types";

import DocRow from "./doc-row";

interface TableDocsProps {
  documents: Document[];
  handleDeleteDocument: (id: string) => Promise<void>;
}

const TableDocs = (props: TableDocsProps) => {
  const { documents, handleDeleteDocument } = props;

  return (
    <Card>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b border-border">
            <tr>
              <th className="text-left px-6 py-4 text-[13px] font-medium text-muted-foreground">
                Name
              </th>

              <th className="text-left px-6 py-4 text-[13px] font-medium text-muted-foreground">
                Size
              </th>

              <th className="text-left px-6 py-4 text-[13px] font-medium text-muted-foreground">
                Upload Date
              </th>

              <th className="text-left px-6 py-4 text-[13px] font-medium text-muted-foreground">
                Status
              </th>

              <th className="text-right px-6 py-4 text-[13px] font-medium text-muted-foreground">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {documents.map((doc: Document, index: number) => (
              <DocRow
                key={doc.id}
                doc={doc}
                index={index}
                documentsLength={documents.length}
                handleDeleteDocument={handleDeleteDocument}
              />
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

export default React.memo(TableDocs);
