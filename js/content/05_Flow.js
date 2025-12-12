window.registerContent(`
## 5. A Typical Flow
### From Document Upload to Insight

How does it all come together? Here is the journey of a single file:

---

### The Journey
1.  **Upload**: User drops a file into the workspace (Experience Layer). It passes to the API (Platform Layer).
2.  **Ingestion**: The Knowledge Layer extracts text, classifies it (e.g., "Legal Contract"), and stores vectors.
3.  **Question**: User asks, "What are the payment terms?"
4.  **Routing**: The Orchestrator selects the "Document Analyst" role.
5.  **Retrieval**: The system searches the Vector Database for chunks related to "payment terms".
6.  **Reasoning**: Validated chunks + the User Question are sent to the Brain (Intelligence Layer).
7.  **Answer**: The AI generates a citation-backed answer.
8.  **Display**: The answer appears in the chat window (Experience Layer).

This flow ensures every answer is grounded in actual data, governance-checked, and context-aware.
`);
