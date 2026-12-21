// Original editorial guides; all examples are illustrative, not client case studies.
export const insightGuides = [
  {
    "slug": "ai-agent-vs-chatbot",
    "title": "AI agent vs chatbot: which does your business need?",
    "intro": "Chatbots help customers get answers. AI agents can also plan and carry out approved tasks across your tools. The right choice depends on what you want to achieve, the systems you use and the decisions that should remain with your team.",
    "focus": "Start with the problem, not the AI. Use a chatbot for conversations, rules for predictable tasks, and an AI agent when a task genuinely needs flexible reasoning and authorised actions.",
    "metaTitle": "AI Agent vs Chatbot | UK Business Guide",
    "metaDescription": "Compare AI agents, chatbots and workflow automation for UK businesses, including use cases, safeguards, costs and how to choose the right option.",
    "sections": [
      {
        "heading": "When a chatbot is the right choice",
        "body": "A chatbot is useful when customers ask repeatable questions about services, opening hours, delivery, pricing or bookings. It can retrieve approved information and collect the details your team needs to respond. Modern chatbots may also have integrations, so the distinction is about the level of autonomy, not whether the interface looks like a chat.",
        "example": "Imagine an architecture studio receiving the same questions about consultations and design services. A chatbot can explain the process, gather an enquiry and pass it to the studio. It should acknowledge missing information and offer a human handoff rather than inventing an answer.",
        "action": "Prepare accurate service information and define when a conversation goes to a person."
      },
      {
        "heading": "When an AI agent is worth considering",
        "body": "An agent is useful when a request requires different steps depending on the situation. It might inspect an enquiry, identify missing details, check an approved calendar and prepare a CRM update. The agent should operate inside specified permissions with clear stopping conditions and human approval for consequential actions.",
        "example": "For example, a service business could use an agent to turn free-text enquiries into structured lead records, draft follow-up questions and present suggested appointment times. Sending a booking confirmation or making important account changes can require approval.",
        "action": "Map the tools, allowed actions and escalation rules before giving an agent access."
      },
      {
        "heading": "When a workflow is better than AI",
        "body": "If a task has a predictable trigger and an agreed sequence of steps, conventional workflow automation can be simpler to test and maintain. Use AI only at the points where unstructured language or ambiguous input makes a rule-based system less useful.",
        "example": "An enquiry form can validate fields, create a CRM lead and notify the team without any AI. Add an AI step only if you need to classify a free-text request or extract useful information that is not already structured.",
        "action": "Write down what should happen for each input and exception before selecting tools."
      },
      {
        "heading": "How to compare costs and results",
        "body": "Compare implementation, integration, usage, hosting and maintenance costs separately. Define success before launch: answer accuracy for a chatbot, task completion for an agent, or reliable handoffs for a workflow. Test ordinary requests, incomplete information and failures, not just ideal demos.",
        "example": "Start with a small pilot and a representative set of test cases. Measure time spent reviewing outputs as well as time saved; a system that produces more rework is not a successful automation.",
        "action": "Agree a baseline, test cases and an ongoing owner before expanding."
      }
    ],
    "related": [
      {
        "href": "/agentic-ai",
        "label": "AI agent development"
      },
      {
        "href": "/ai-chatbots",
        "label": "AI chatbot development"
      },
      {
        "href": "/workflow-automation",
        "label": "Workflow automation"
      },
      {
        "href": "/ai-automation-readiness-checklist",
        "label": "AI automation readiness checklist"
      }
    ],
    "datePublished": "2026-12-21",
    "heroTitle": [
      "AI agent vs chatbot.",
      "Which fits your business?"
    ],
    "cover": {
      "src": "/insights/ai-assistant.webp",
      "alt": "Blue glass chat bubble and AI crystal connecting calendar, email and approval icons"
    },
    "readingNote": "Decision guide"
  },
  {
    "slug": "ai-automation-readiness-checklist",
    "title": "AI automation readiness checklist for small businesses",
    "intro": "A successful automation begins with a clear process, reliable data and a way to measure results. Use this practical guide to decide what to automate first, what to connect and what should remain under human control.",
    "focus": "Choose one measurable bottleneck with a clear owner. A controlled pilot is a better starting point than automating an entire department before you know what works.",
    "metaTitle": "AI Automation Readiness Checklist | Small Businesses",
    "metaDescription": "A practical AI automation checklist for small UK businesses: evaluate processes, data, integrations, approvals, testing and ongoing costs.",
    "sections": [
      {
        "heading": "Choose a repeatable process",
        "body": "List the steps, inputs, outputs and exceptions for a task such as enquiry qualification, appointment follow-up or customer onboarding. Record its frequency, typical completion time and where the work gets stuck. Choose a process with a clear output and an owner who can review changes.",
        "example": "An agency that spends time copying contact forms into a CRM can start with that handoff rather than automating the entire sales funnel. Document any duplicate records, missing details and manual checks.",
        "action": "Write down the current process and one measurable target."
      },
      {
        "heading": "Check your data and integrations",
        "body": "Identify the website, CRM, calendar, email or other systems that need to exchange information. Confirm approved access, API availability, data quality and which personal information is necessary. Keep credentials out of prompts and use anonymised test data where possible.",
        "example": "If an enquiry arrives by email, decide which fields the automation needs to extract, how it validates them, where they are stored and what happens when a required field is missing.",
        "action": "List required systems, data fields and who owns access."
      },
      {
        "heading": "Define boundaries and approvals",
        "body": "Decide which tasks can run automatically, which need review and what should happen when information is uncertain. Give integrations only the permissions they need, provide an escalation route and keep useful logs for investigations.",
        "example": "A workflow may prepare an email or an appointment suggestion, but a team member can approve the message before it goes to the customer. Set limits, retries and a manual fallback for failed integrations.",
        "action": "Agree approval points, escalation rules and a recovery process."
      },
      {
        "heading": "Measure a pilot before expanding",
        "body": "Agree acceptance tests and a baseline for time spent, errors or successful handoffs. Test common cases, missing information, duplicates and outages. Review ongoing hosting, model usage and maintenance costs before extending the automation to more teams or tasks.",
        "example": "Track results over a pilot period: successful handoffs, number of exceptions, review time and total operating cost. If the process performs reliably, expand it incrementally with the same oversight.",
        "action": "Set a pilot scope, success measures and a review date."
      }
    ],
    "related": [
      {
        "href": "/business-process-automation",
        "label": "Business process automation"
      },
      {
        "href": "/workflow-automation",
        "label": "Workflow automation"
      },
      {
        "href": "/custom-ai-integrations",
        "label": "Custom AI integrations"
      },
      {
        "href": "/ai-agent-vs-chatbot",
        "label": "AI agent vs chatbot decision guide"
      }
    ],
    "datePublished": "2026-12-21",
    "heroTitle": [
      "AI automation readiness",
      "checklist for small businesses."
    ],
    "cover": {
      "src": "/insights/website-audit.webp",
      "alt": "Blue glass checklist, shield, analytics charts and luminous heartbeat"
    },
    "readingNote": "Practical checklist"
  }
];
export type InsightGuide = (typeof insightGuides)[number];
