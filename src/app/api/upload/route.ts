import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";

import { MAX_SIZE } from "@/constants";
import { addChunks } from "@/lib/chromadb";
import {
  isSupportedFormat,
  parseDocument,
  splitIntoChunks,
} from "@/lib/document-parser";
import { createEmbeddings } from "@/lib/embeddings";

const handleDocumentUpload = async (req: NextRequest) => {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        {
          success: false,
          documentId: "",
          chunkCount: 0,
          message: "File not found",
        },
        { status: 400 },
      );
    }

    if (!isSupportedFormat(file.type)) {
      return NextResponse.json(
        {
          success: false,
          documentId: "",
          chunkCount: 0,
          message: `Unsupported format: ${file.type}`,
        },
        { status: 415 },
      );
    }

    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        {
          success: false,
          documentId: "",
          chunkCount: 0,
          message: "File too large. Maximum 10MB",
        },
        { status: 413 },
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const text = await parseDocument(buffer, file.type);

    if (!text?.trim()) {
      return NextResponse.json(
        {
          success: false,
          documentId: "",
          chunkCount: 0,
          message: "Document is empty or text extraction failed",
        },
        { status: 422 },
      );
    }

    const chunks = splitIntoChunks(text);
    const documentId = crypto.randomUUID();
    const embeddings = await createEmbeddings(chunks);

    await addChunks(documentId, file.name, file.size, chunks, embeddings);

    return NextResponse.json({
      success: true,
      documentId,
      chunkCount: chunks.length,
      fileSize: file.size,
      message: `Document successfully uploaded and split into ${chunks.length} chunks`,
    });
  } catch (error) {
    console.error("Upload error:", error);

    return NextResponse.json(
      {
        success: false,
        documentId: "",
        chunkCount: 0,
        message: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined,
      },
      { status: 500 },
    );
  }
};

export { handleDocumentUpload as POST };
