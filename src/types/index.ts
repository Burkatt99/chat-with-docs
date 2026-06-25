import { SUPPORTED_FORMATS } from "../constants";

export type DocumentStatus = "processing" | "indexed" | "error";
export type MessageRole = "user" | "assistant";

export type SupportedMimeType = (typeof SUPPORTED_FORMATS)[number];

export interface Document {
  id: string;
  name: string;
  size: number;
  uploadedAt: string;
  status: DocumentStatus;
  chunkCount?: number;
}

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  sources?: Source[];
  createdAt?: string;
}

export interface Source {
  documentName: string;
  chunk: string;
  chunksCount?: number;
}

export interface UploadResponse {
  success: boolean;
  documentId: string;
  chunkCount: number;
  message: string;
}

export interface ChatRequest {
  messages: Message[];
  documentIds?: string[];
}

export type UploadState =
  | "idle"
  | "dragover"
  | "uploading"
  | "success"
  | "error";
