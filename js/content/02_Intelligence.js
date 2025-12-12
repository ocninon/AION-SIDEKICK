window.registerContent(`
## 2. Intelligence Layer
### AI as Clearly Defined "Roles"

Beneath the interface lies the **Intelligence Layer**, where we define the "brains" of the operation. Instead of a single chaotic AI, we define strict **Roles** or Agents.

---

### The Brain
*   **Locally Hosted LLM**: The core reasoning engine runs locally (via local LLM), ensuring data privacy and governed inference.

### AI Roles
We define specific job descriptions for the AI:
*   **Super Assistant**: The generalist. Can access broad context.
*   **Document Analyst**: The specialist. Scoped to a single file.
*   **Ingestion Agent**: Behind-the-scenes role that classifies and tags new files.
*   **Drafting Agent**: Specialized in formatting and generating document outputs.

### Governance Prompts
Each role operates under strict **Governance Prompts**—rules that dictate:
*   What data it can access.
*   How it should cite sources.
*   Formatting constraints.

> **Stakeholder View**: This layer answers *"Who is the AI in this scenario, and what are they allowed to do?"*
`);
