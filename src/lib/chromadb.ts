import { ChromaClient, EmbeddingFunction } from "chromadb";

import { Source } from "../types";

const client = new ChromaClient({
  host: process.env.CHROMA_HOST || "localhost",
  port: Number(process.env.CHROMA_PORT) || 8000,
  ssl: false,
});

const COLLECTION_NAME = "documents";

const noEmbeddingFunction: EmbeddingFunction = {
  generate: async () => {
    throw new Error("Embedding function should not be called directly");
  },
};

export const getCollection = async () =>
  await client.getOrCreateCollection({
    name: COLLECTION_NAME,
    metadata: { "hnsw:space": "cosine" },
    embeddingFunction: noEmbeddingFunction,
  });

export const addChunks = async (
  documentId: string,
  documentName: string,
  fileSize: number,
  chunks: string[],
  embeddings: number[][],
) => {
  const collection = await getCollection();

  const ids = chunks.map((_, i) => `${documentId}_chunk_${i}`);
  const metadatas = chunks.map(() => ({
    documentId,
    documentName,
    fileSize,
  }));

  await collection.add({
    ids,
    embeddings,
    documents: chunks,
    metadatas,
  });
};

export const queryChunks = async (
  embedding: number[],
  topK = 5,
  documentIds?: string[],
): Promise<{
  chunks: string[];
  sources: Source[];
}> => {
  const collection = await getCollection();

  const whereFilter = documentIds?.length
    ? { documentId: { $in: documentIds } }
    : undefined;

  const results = await collection.query({
    queryEmbeddings: [embedding],
    nResults: topK,
    where: whereFilter,
  });

  const chunks = results.documents[0] as string[];
  const sources = (
    results.metadatas[0] as { documentName: string; fileSize: number }[]
  ).map((meta, i) => ({
    documentName: meta.documentName,
    fileSize: meta.fileSize,
    chunk: chunks[i],
  }));

  return { chunks, sources };
};

export const deleteDocument = async (documentId: string) => {
  const collection = await getCollection();

  await collection.delete({ where: { documentId } });
};
