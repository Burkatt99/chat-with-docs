import { useCallback, useEffect, useRef, useState } from "react";

import { documentsApi } from "@/lib/api";
import type { Document } from "@/types";

interface UseDocumentsReturn {
  documents: Document[];
  hasDocuments: boolean;
  isLoading: boolean;
  error: string | null;
  addDocument: (
    documentId: string,
    fileName: string,
    chunkCount: number,
  ) => void;
  deleteDocument: (id: string) => Promise<void>;
  refetchAllDocs: () => Promise<void>;
}

const useDocuments = (): UseDocumentsReturn => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const hasFetched = useRef(false);

  const hasDocuments = documents.length > 0;

  const fetchDocuments = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await documentsApi.fetchAll();

      setDocuments(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (hasFetched.current) return;

    hasFetched.current = true;
    void fetchDocuments();
  }, [fetchDocuments]);

  const addDocument = useCallback(
    (documentId: string, fileName: string, chunkCount: number) => {
      const newDocument: Document = {
        id: documentId,
        name: fileName,
        size: 0,
        uploadedAt: new Date().toISOString(),
        status: "processing",
        chunkCount,
      };

      setDocuments((prev) => [newDocument, ...prev]);
    },
    [],
  );

  const deleteDocument = useCallback(
    async (id: string) => {
      setDocuments((prev) => prev.filter((doc) => doc.id !== id));

      try {
        await documentsApi.delete(id);
      } catch (err) {
        await fetchDocuments();
        setError(
          err instanceof Error ? err.message : "Error deleting document",
        );
      }
    },
    [fetchDocuments],
  );

  return {
    documents,
    isLoading,
    error,
    hasDocuments,
    addDocument,
    deleteDocument,
    refetchAllDocs: fetchDocuments,
  };
};

export default useDocuments;
