export const documentsApi = {
  fetchAll: async () => {
    const response = await fetch("/api/documents");

    if (!response.ok) {
      throw new Error("Failed to fetch documents");
    }

    return response.json();
  },

  delete: async (documentId: string) => {
    const response = await fetch("/api/documents", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ documentId }),
    });

    if (!response.ok) {
      throw new Error("Failed to delete document");
    }
  },

  upload: async (file: File) => {
    const formData = new FormData();

    formData.append("file", file);

    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json();

      throw new Error(error.message || "Failed to upload document");
    }

    return response.json();
  },
};

export const chatApi = {
  sendMessage: async (
    messages: { role: string; content: string }[],
    documentIds?: string[],
    signal?: AbortSignal,
  ) => {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages,
        documentIds,
      }),
      signal,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Failed to get response");
    }

    return data;
  },
};
