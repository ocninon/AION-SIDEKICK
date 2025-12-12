window.registerContent(`
## 3. Knowledge Layer
### Making Documents Understandable

The **Knowledge Layer** is the system's memory. It handles the transformation of raw files into structured, searchable knowledge.

---

### Ingestion Pipeline
1.  **Extract**: Text and tables are pulled from PDFs, Word docs, and other formats.
2.  **Classify**: An AI agent determines the document type (e.g., "Policy", "Contract") and domain.
3.  **Chunk & Embed**: Content is split into semantic chunks and converted into vector embeddings.

### Storage & Indexes
*   **Relational Database**: Stores the "Source of Truth"—files, metadata, tags, and user history.
*   **Vector Database**: Stores the "Meaning"—embeddings that allow the AI to find relevant passages based on concepts rather than just keywords.

> **Stakeholder View**: This layer answers *"How does the system actually understand and organize our documents?"*
`);
