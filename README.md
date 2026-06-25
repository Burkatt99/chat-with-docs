# Chat With Your Docs

An AI-powered document chat application that allows you to upload documents and ask questions about their content. Built with Next.js, LangChain.js, ChromaDB, and OpenAI.

---

## How It Works

The application is built around a **RAG (Retrieval-Augmented Generation)** pipeline — a technique that allows an AI to answer questions based on specific documents rather than its general training data.

### Upload Flow

When you upload a document, the following happens:

1. **Parsing** — the document is parsed based on its format (PDF via `unpdf`, DOCX via `mammoth`, TXT/MD natively)
2. **Chunking** — the extracted text is split into overlapping chunks (~1000 characters with 200 character overlap) using LangChain's `RecursiveCharacterTextSplitter`, which intelligently splits by paragraphs, then sentences, then words
3. **Embedding** — each chunk is converted into a vector (array of 1536 numbers) using OpenAI's `text-embedding-3-small` model. Similar text produces similar vectors
4. **Storage** — chunks and their vectors are stored in ChromaDB with metadata (document ID, document name)

### Chat Flow

When you ask a question:

1. **Embedding** — your question is converted into a vector using the same embedding model
2. **Retrieval** — ChromaDB finds the top 5 most semantically similar chunks using cosine similarity
3. **Generation** — the relevant chunks are passed as context to `gpt-4o-mini` along with your question and a carefully crafted system prompt
4. **Response** — the AI answers based only on the provided context and cites its sources

---

## Tech Stack

| Layer | Technology | Why |
|---|---|---|
| Framework | Next.js 15 (App Router) | Full-stack React framework, API routes, server components |
| Styling | Tailwind CSS + shadcn/ui | Rapid UI development with consistent design system |
| AI SDK | Vercel AI SDK | Simplified LLM integration and streaming |
| RAG Pipeline | LangChain.js | Text splitting, embedding orchestration |
| LLM | OpenAI gpt-4o-mini | Cost-efficient, fast, high quality |
| Embeddings | OpenAI text-embedding-3-small | Best price/performance ratio for semantic search |
| Vector DB | ChromaDB | Simple local setup, no configuration required |
| PDF Parsing | pdf-parse | Lightweight Node.js PDF text extraction library (no browser dependencies, works in server environments) |
| DOCX Parsing | mammoth | Reliable Word document text extraction |

---

## Architecture 

┌──────────────┐
│   Frontend   │  (Next.js Chat UI)
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  API Route   │  (/api/chat)
└──────┬───────┘
       │
       ▼
┌────────────────────┐
│ Embedding Layer    │  OpenAI Embeddings
└──────┬─────────────┘
       │
       ▼
┌────────────────────┐
│ Vector DB          │  ChromaDB
│ (Similarity Search)│
└──────┬─────────────┘
       │
       ▼
┌────────────────────┐
│ Context Builder    │  Top-K chunks → prompt
└──────┬─────────────┘
       │
       ▼
┌────────────────────┐
│ LLM (GPT-4o-mini)  │  Answer generation
└──────┬─────────────┘
       │
       ▼
┌──────────────┐
│  Response    │  + Sources metadata
└──────────────┘

---
## Getting Started

### Prerequisites

- Node.js 18+
- npm
- Docker (for ChromaDB)
- OpenAI API key with billing enabled

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/Burkatt99/chat-with-docs.git
cd chat-with-docs
```

**2. Install dependencies**

```bash
npm install
```

**3. Set up environment variables**

Create a `.env.local` file in the root directory:

```env
OPENAI_API_KEY=sk-your-openai-api-key
CHROMA_HOST=localhost
CHROMA_PORT=8000
```

**4. Start ChromaDB**

```bash
docker run -d -p 8000:8000 --name chromadb chromadb/chroma
```

Verify it's running:

```bash
curl http://localhost:8000/api/v2/heartbeat
```

**5. Start the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Supported File Formats

| Format | Extension | Notes |
|---|---|---|
| PDF | `.pdf` | Text-based PDFs only (not scanned images) |
| Word | `.docx` | Microsoft Word documents |
| Text | `.txt` | Plain text files |
| Markdown | `.md` | Markdown files |

Maximum file size: **10MB**

---

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── upload/route.ts       # Document upload, parsing, embedding
│   │   ├── chat/route.ts         # RAG pipeline, LLM response
│   │   └── documents/route.ts    # Document list and deletion
│   ├── chat/page.tsx             # Main chat interface
│   └── documents/page.tsx        # Document management
├── features/
│   ├── chat/                     # Chat components and hooks
│   ├── documents/                # Document management components and hooks
│   └── upload/                   # Upload logic and components
├── lib/
│   ├── chromadb.ts               # ChromaDB client and operations
│   ├── document-parser.ts        # Multi-format document parsing
│   ├── embeddings.ts             # OpenAI embedding generation
│   └── api.ts                   # Client-side API layer
└── constants/
    └── types.ts                  # TypeScript interfaces
```

---

## Production & Scalability

### Current Limitations

The current implementation is optimized for demonstration purposes and runs entirely locally. Several things would need to change for production use.

### What I Would Change for Production

**File Storage → AWS S3**

Currently, uploaded files are processed directly in memory as `Buffer` objects and are never persisted to disk — only their extracted text and embeddings end up in ChromaDB. For production, original files should be stored in **AWS S3** because:

- Files are stored durably across server restarts and deployments
- S3 provides virtually unlimited storage with pay-per-use pricing
- Pre-signed URLs allow secure direct browser-to-S3 uploads, bypassing the server entirely for large files
- Files can be re-processed if the parsing or embedding pipeline changes
- S3 lifecycle policies can automatically archive or delete old files

**Vector Database → AWS Aurora PostgreSQL + pgvector**

ChromaDB is excellent for local development but requires a separately managed Docker container. In production, **pgvector** (a PostgreSQL extension) provides:

- Managed infrastructure with automatic backups and scaling
- No separate service to maintain — one less thing to monitor
- SQL familiarity for querying and filtering documents
- Aurora Serverless scales to zero when not in use, reducing costs

**Background Processing → AWS SQS + Lambda**

Currently, document upload is synchronous — the user waits while parsing, chunking, and embedding all happen in the request. For large documents this can take 10-30 seconds. With **SQS + Lambda**:

- Upload returns immediately with a job ID
- Processing happens asynchronously in a Lambda function
- Frontend polls for status or uses WebSockets to receive completion notification
- Failed jobs are automatically retried

**Deployment → Vercel + AWS**

- Next.js app deployed on **Vercel** for automatic scaling, edge caching, and zero-config deployments
- **CloudFront CDN** for static asset caching globally
- **AWS Secrets Manager** for secure API key management

**Authentication → NextAuth.js**

Currently anyone can upload and read documents. Production requires authentication so users only access their own documents.

---

## What I Would Add With More Time

### 1. Streaming Responses

The current implementation waits for the complete AI response before displaying it. Streaming via Vercel AI SDK's `streamText` would show the response word-by-word as it's generated, making the experience feel significantly faster and more interactive — especially important for long answers.

### 2. Fallback Responses

If the OpenAI API is unavailable or returns an error, the app currently shows a generic error message. I would implement graceful degradation — a fallback message explaining what happened, with the option to retry, and potentially a secondary model as backup.

### 3. Source Text Highlighting

Currently, the sources panel shows which document a chunk came from but displays the raw chunk text. I would add inline highlighting — showing exactly which sentence in the original document was used, with a "jump to location" feature that opens the document at that position.

### 4. Relevance Scoring & Smart Retrieval Filtering

Right now, all retrieved chunks from ChromaDB are treated equally, which can introduce noise and reduce answer quality. I would introduce a proper relevance scoring layer to improve retrieval precision.

Since Chroma does not always provide usable scores directly, I would rely on similarity-based ranking (cosine distance) or an additional reranking step.

### 5. Persistent Chat History Across Routes

Currently, chat state is stored only in memory, meaning it resets on page reload or navigation. I would persist chat sessions so users can continue conversations seamlessly.

### 6. Multi-Chat Support (ChatGPT-like Architecture)

The current system supports only one conversation thread. I would extend it into a multi-chat system similar to ChatGPT. This would significantly improve UX and bring the app closer to production-grade AI chat systems.

### 7. Clear Chat + Session Reset

Currently there is no explicit way to reset the conversation cleanly. I would add a dedicated “Clear Chat” action. This gives users full control over their session state.

### 8. Smarter Context Construction

Right now, context is built using a fixed number of chunks. I would improve this by making context construction dynamic and token-aware.

### 9. Document Management

The documents page is currently a simple table. I would add full document preview, the ability to organize documents into folders and categories, bulk operations (delete multiple, move to folder), and search/filter by name, date, or status.

### 10. Authentication & Multi-tenancy

I would implement user registration and login via **NextAuth.js** with support for both individual users and organizations. Companies would get a shared workspace where multiple employees can upload documents and share chat history. This would require isolating ChromaDB collections per organization.

### 11. Licensing & Billing

A tiered subscription model based on number of documents, storage, and users — integrated with **Stripe**. Free tier for individuals, paid plans for teams and enterprises.

### 12. UI Improvements

Dark/light theme toggle, responsive design for mobile and tablet, keyboard shortcuts, and accessibility improvements (proper ARIA labels, focus management).

### 13. Voice Interface

Voice input using the **Web Speech API** for asking questions, and text-to-speech for AI responses using **OpenAI TTS API**. This would make the app accessible hands-free.

### 14. Image Understanding

Support for uploading images alongside documents, using **GPT-4o's vision capabilities** to extract and understand text, diagrams, charts, and photos. This would allow users to ask questions about visual content.

### 15. Testing

Full test coverage across three layers:
- **Unit tests** (Jest) for utility functions, parsers, and chunking logic
- **Integration tests** for API routes with mocked OpenAI and ChromaDB
- **E2E tests** (Playwright) for critical user flows: upload → chat → delete

## Results
![Documets List](./public/img/1.png)

![Upload doc](./public/img/2.png)

![Chat Area](./public/img/3.png)

![Result Answer](./public/img/4.png)
