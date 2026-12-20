// Plain-language service descriptions that answer distinct buyer questions.
export const aiServiceContent: Record<string, { heading: string; body: string }[]> = {
  "agentic-ai": [
    { heading: "When an AI agent is the right fit", body: "An AI agent can help with a multi-step task, such as qualifying an enquiry, summarising a support thread and preparing a CRM entry. Unlike a fixed chatbot, it can choose between approved tools according to the request. A simple rule-based workflow is often a better fit for predictable tasks." },
    { heading: "Define what the agent is allowed to do", body: "We start by agreeing the tasks, data sources and tool permissions. Actions such as sending customer messages, changing records or committing money can require human approval. The agent needs clear stopping conditions, an escalation path and logs for troubleshooting." },
    { heading: "Test against real examples before launch", body: "Bring anonymised examples of common requests and difficult exceptions. Together we define acceptance criteria for completion, accuracy, handoffs and operating cost. We can quote once we know which systems need to connect and how much ongoing usage to expect." },
  ],
  "ai-chatbots": [
    { heading: "Customer support and enquiry capture", body: "A website chatbot can answer recurring questions about your services, help visitors choose the right contact route and collect the information your team needs to respond. It should be clear when a visitor is speaking to AI and easy to reach a person." },
    { heading: "Answers based on your business information", body: "We agree the approved content, such as service descriptions, opening information and policies. Where appropriate, a chatbot can retrieve answers from this material. Uncertain questions should trigger a clarification or human handover rather than an invented answer." },
    { heading: "What affects the cost of a chatbot?", body: "Pricing depends on the number of customer journeys, languages, knowledge sources, integrations and expected conversation volume. We agree which channels and lead-capture information are in scope, along with testing, privacy controls and an ongoing support plan." },
  ],
  "rag-knowledge-assistants": [
    { heading: "Search the information your team already has", body: "Retrieval-augmented generation (RAG) connects an AI assistant to approved documents, knowledge bases or other sources. It retrieves relevant passages before drafting an answer, helping staff find procedures, policies and reference information without reading every document manually." },
    { heading: "Permissions, citations and reliable retrieval", body: "We plan how documents are imported, indexed and refreshed, and how user access is enforced. Answers can reference their sources so users can check the original material. When the sources do not cover a question, the assistant should explain that rather than treat a guess as fact." },
    { heading: "Evaluate with representative questions", body: "An effective project starts with a collection of real questions and expected sources. Test retrieval relevance, answer accuracy, permission boundaries, document changes and latency before rollout. The scope and operating costs depend on document volume, access rules and model usage." },
  ],
  "workflow-automation": [
    { heading: "Connect repeatable tasks across your tools", body: "Workflow automation is useful when your team repeatedly copies data between forms, inboxes, spreadsheets and a CRM. For example, a new enquiry can be validated, recorded in the right system and routed to the appropriate person without retyping the details." },
    { heading: "Build explicit triggers and error handling", body: "We map each trigger, action, validation rule and handover with your team. The workflow should handle duplicate events, missing information and temporary API failures. Logs, retry limits and failure notifications help make automated processes easier to support." },
    { heading: "Measure the change after launch", body: "Before building, document how often the task occurs, how long it takes and the common errors. After a controlled launch, compare those measures with the automated process. Complex integrations or unusual permissions may require a separate discovery stage." },
  ],
  "business-process-automation": [
    { heading: "Start with a process, not a software tool", body: "Business process automation helps teams streamline activities such as customer onboarding, approval requests, reporting and administrative handovers. The first step is to map the existing process, identify delays and decide which decisions still need a person." },
    { heading: "Choose automation that fits the team", body: "We look at the systems you already use, the information each step requires and what happens when a request falls outside the usual rules. A combination of forms, workflow rules and AI assistance may be appropriate; not every step needs AI." },
    { heading: "Roll out in manageable stages", body: "Agree a small initial process, acceptance criteria, permissions and an operational owner. Pilot it with the team, monitor exceptions and establish a way to recover if an integration fails. Then expand based on what the first stage actually achieves." },
  ],
  "custom-ai-integrations": [
    { heading: "Add intelligence to an existing website or app", body: "Custom AI integration work can connect an existing application to an approved model or knowledge source, such as adding a document search assistant, drafting support responses or extracting structured information for review." },
    { heading: "Review the technical and data requirements", body: "We check available APIs, authentication, usage limits, data retention, prompt design and how responses will be validated. Only the information needed for the task should be sent to the relevant systems, and sensitive actions may need an explicit approval step." },
    { heading: "Plan development and ongoing operation", body: "A tailored integration needs a clear input and output, realistic test cases, error handling and a way to monitor costs. We quote based on the systems involved, required functionality, expected usage and the support needed after launch." },
  ],
};
