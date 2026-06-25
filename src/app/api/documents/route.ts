import { NextResponse } from "next/server";

import { getCollection } from "@/lib/chromadb";
import type { Document } from "@/types";

const fetchAllDocuments = async () => {
  try {
    const collection = await getCollection();

    const results = await collection.get({
      include: ["metadatas"],
    });

    if (!results.metadatas.length) {
      return NextResponse.json([]);
    }

    const documentsMap = new Map<string, Document>();

    results.metadatas.forEach((metadata) => {
      const meta = metadata as {
        documentId: string;
        documentName: string;
        fileSize: number;
      };

      if (!documentsMap.has(meta.documentId)) {
        documentsMap.set(meta.documentId, {
          id: meta.documentId,
          name: meta.documentName,
          size: meta.fileSize || 0,
          uploadedAt: new Date().toISOString(),
          status: "indexed",
          chunkCount: 1,
        });
      } else {
        const doc = documentsMap.get(meta.documentId)!;

        doc.chunkCount = (doc.chunkCount || 0) + 1;
      }
    });

    return NextResponse.json(Array.from(documentsMap.values()));
  } catch (error) {
    console.error("Documents fetch error:", error);

    return NextResponse.json([], { status: 500 });
  }
};

const deleteDocument = async (req: Request) => {
  try {
    const { documentId } = await req.json();

    if (!documentId) {
      return NextResponse.json(
        { message: "documentId is required" },
        { status: 400 },
      );
    }

    const { deleteDocument } = await import("@/lib/chromadb");

    await deleteDocument(documentId);

    return NextResponse.json({ success: true, message: "Document deleted" });
  } catch (error) {
    console.error("Delete error:", error);

    return NextResponse.json(
      { success: false, message: "Error deleting document" },
      { status: 500 },
    );
  }
};

export { fetchAllDocuments as GET, deleteDocument as DELETE };
