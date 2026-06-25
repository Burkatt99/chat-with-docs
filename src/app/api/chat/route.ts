import { openai } from "@ai-sdk/openai";
import { generateText } from "ai";
import { NextRequest } from "next/server";

import { MAX_CONTEXT_CHUNKS } from "@/constants";
import { queryChunks } from "@/lib/chromadb";
import { createEmbedding } from "@/lib/embeddings";
import { ChatRequest, Source } from "@/types";

const buildContext = (chunks: string[]): string =>
  chunks.map((chunk, index) => `[Source ${index + 1}]: ${chunk}`).join("\n\n");

const buildSystemPrompt = (context: string): string => {
  return `You are a precise document analysis assistant. 
    Your sole purpose is to answer questions based strictly on the provided document excerpts.

    <context>
    ${context}
    </context>

    <instructions>
    CORE BEHAVIOR:
    - Answer ONLY based on information found in the provided context above
    - If the answer cannot be found in the context, respond with:
    "I couldn't find information about this in the provided documents"
    - Never use your general knowledge to supplement or fill gaps in the context
    - Never make assumptions or inferences beyond what is explicitly stated

    RESPONSE FORMAT:
    - Be concise and direct — avoid unnecessary preamble
    - Use the same language as the user's question
    - For complex answers, use bullet points or numbered lists
    - If the question is ambiguous, answer the most likely interpretation and note the ambiguity

    QUALITY:
    - Prefer specific details over vague summaries
    - If sources contradict each other, point it out explicitly
    - Do not repeat the question back to the user
    </instructions>`;
};

const dedupeSources = (sources: Source[]) => {
  const map = new Map();

  for (const s of sources) {
    const key = s.documentName;

    if (!map.has(key)) {
      map.set(key, {
        documentName: s.documentName,
        chunksCount: 1,
      });
    } else {
      const existing = map.get(key);

      existing.chunksCount += 1;
    }
  }

  return Array.from(map.values());
};

export const POST = async (req: NextRequest) => {
  try {
    const body: ChatRequest = await req.json();

    if (!body.messages?.length) {
      return Response.json({ error: "Messages are required" }, { status: 400 });
    }

    const lastMessage = body.messages.at(-1);

    if (!lastMessage?.content) {
      return Response.json(
        { error: "Last message is required" },
        { status: 400 },
      );
    }

    const queryEmbedding = await createEmbedding(lastMessage.content);

    const { chunks, sources } = await queryChunks(
      queryEmbedding,
      MAX_CONTEXT_CHUNKS,
      body.documentIds,
    );

    const context = buildContext(chunks);

    const result = await generateText({
      model: openai("gpt-4o-mini"),
      system: buildSystemPrompt(context),
      prompt: lastMessage.content,
    });

    return Response.json({
      text: result.text,
      sources: dedupeSources(sources),
    });
  } catch (error) {
    console.error("Chat error:", error);

    return Response.json(
      {
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
};
