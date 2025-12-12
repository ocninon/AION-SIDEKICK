window.registerContent(`
## 4. Platform Layer
### The Engine Room

The **Platform Layer** represents the core infrastructure that powers the entire system. It connects the user experience to the data and AI models.

---

### Core Infrastructure
*   **Backend API (FastAPI)**: The central nervous system. Routes messages, handles file uploads, and manages system state.
*   **Orchestration Logic**: The "Air Traffic Controller". It decides:
    *   Which agent should handle a query?
    *   Is this a search task or a generation task?
    *   Does this user have permission to see this file?
*   **LLM Runtime**: The environment for hosting and running the local models, handling performance tuning and resource management.

> **Stakeholder View**: This layer answers *"What’s the engine under the hood that makes all of this function reliably?"*
`);
