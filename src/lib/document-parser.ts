import mammoth from "mammoth";
import { PDFParse } from "pdf-parse";

import { SUPPORTED_FORMATS } from "../constants";
import { SupportedMimeType } from "../types";

const parsePDF = async (buffer: Buffer): Promise<string> => {
  const parser = new PDFParse({
    data: buffer,
  });
  const result = await parser.getText();

  return result.text;
};

const parseDOCX = async (buffer: Buffer): Promise<string> => {
  const result = await mammoth.extractRawText({ buffer });

  return result.value;
};

const parsePlainText = (buffer: Buffer): string => {
  return buffer.toString("utf-8");
};

export const isSupportedFormat = (
  mimeType: string,
): mimeType is SupportedMimeType =>
  SUPPORTED_FORMATS.includes(mimeType as SupportedMimeType);

export const parseDocument = async (
  buffer: Buffer,
  mimeType: string,
): Promise<string> => {
  if (!isSupportedFormat(mimeType)) {
    throw new Error(
      `Unsupported file type: ${mimeType}. Please upload a PDF, DOCX, TXT, or MD file.`,
    );
  }

  switch (mimeType) {
    case "application/pdf":
      return parsePDF(buffer);

    case "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
      return parseDOCX(buffer);

    case "text/plain":
    case "text/markdown":
      return parsePlainText(buffer);

    default:
      throw new Error(`Unsupported file type: ${mimeType}`);
  }
};

export const splitIntoChunks = (
  text: string,
  chunkSize = 500,
  overlap = 50,
): string[] => {
  if (overlap >= chunkSize) {
    throw new Error("Overlap must be smaller than chunkSize");
  }

  const words = text.split(/\s+/);
  const chunks: string[] = [];
  const step = chunkSize - overlap;

  for (let i = 0; i < words.length; i += step) {
    const chunk = words.slice(i, i + chunkSize).join(" ");

    if (chunk) {
      chunks.push(chunk);
    }
  }

  return chunks;
};

export const getFileExtension = (filename: string): string =>
  filename.split(".").pop()?.toLowerCase() || "";

export const getFormatLabel = (mimeType: string): string => {
  const labels: Record<string, string> = {
    "application/pdf": "PDF",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
      "Word document",
    "text/plain": "Text file",
    "text/markdown": "Markdown file",
  };

  return labels[mimeType] || "Unknown format";
};
