"use client";

import Loader from "@/components/loader";
import EmptyList from "@/features/documents/components/empty-list";
import Header from "@/features/documents/components/header";
import TableDocs from "@/features/documents/components/table/table-docs";
import useDocuments from "@/hooks/use-documents";

const DocumentsPage = () => {
  const { isLoading, documents, hasDocuments, deleteDocument, refetchAllDocs } =
    useDocuments();

  return (
    <div className="min-h-screen bg-background">
      <Header
        documentsLength={documents.length}
        onAddDocument={refetchAllDocs}
      />

      <div className="max-w-7xl mx-auto px-6 py-8">
        {isLoading ? (
          <Loader />
        ) : hasDocuments ? (
          <TableDocs
            documents={documents}
            handleDeleteDocument={deleteDocument}
          />
        ) : (
          <EmptyList />
        )}
      </div>
    </div>
  );
};

export default DocumentsPage;
