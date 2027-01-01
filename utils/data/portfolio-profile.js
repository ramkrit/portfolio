export const domains = [
  { id: "healthcare", number: "01", name: "Healthcare & workforce", subtitle: "UK NHS SaaS · Acetech", description: "Enterprise workforce scheduling, NHS data integration, employee operations, and laboratory workflows.", projects: [
    {name: "NHS E-Rostering & Workforce Management", featured: true, proof: "UK NHS hospitals", context: "Hospital workforce teams need to manage shifts, leave, staff records and related operational workflows across multiple systems.", summary: "Architected and developed an e-Rostering SaaS platform for UK NHS hospitals, supporting automated shift scheduling and workforce management.", details: "Built configurable leave workflows, job planning, payroll, employee relations and digital document management. Developed bidirectional Electronic Staff Record (ESR) data pipelines; integrated BambooHR, DocuSign, Outlook Calendar and Azure Active Directory SSO.", tags: ["Node.js", "Express.js", "MySQL", "AWS", "Azure AD", "REST APIs"], result: "Connected NHS workforce data and automated scheduling and employee-management workflows across the platform."},
    {name: "Laboratory Management System", summary: "Developed a microservices-based platform for laboratory operations, with a dedicated identity and access management (IAM) service.", details: "Designed report request generation, status tracking and lifecycle management across laboratory operations.", tags: ["NestJS", "React.js", "MySQL", "Azure", "Microservices"], result: "Centralized report-request workflows and access management for lab operations."},
  ]},
  { id: "finance", number: "02", name: "Finance & ERP", subtitle: "Financial workflow automation · TyrePlex", description: "Accounting integrations, reconciliation, purchasing and financial operations across enterprise workflows.", projects: [
    {name: "Zoho Books & ERP Integration", featured: true, proof: "~90% reduction", context: "Finance and operations teams needed to reconcile ERP transactions with accounting records while managing purchases, inventory, customer and vendor accounts.", summary: "Designed and delivered bidirectional integration between the internal ERP and Zoho Books, automating the flow of invoices, purchase bills, credit notes, bank transactions and customer/vendor records.", details: "Implemented automated reconciliation and accounting workflows covering debit notes, purchases, inventory and stock audits, bringing operational and financial records into sync.", tags: ["NestJS", "TypeScript", "Zoho Books API", "ERP", "Reconciliation"], result: "Reduced manual accounting effort by approximately 90% through automated reconciliation."},
  ]},
  { id: "automotive", number: "03", name: "Automotive & commerce", subtitle: "Dealer SaaS · TyrePlex", description: "Modernization of dealer platforms, transactional workflows and event-driven communication services.", projects: [
    {name: "Dealer SaaS Modernization", summary: "Migrated business workflows from a legacy PHP monolith to distributed NestJS microservices on AWS, with a Next.js frontend.", details: "Built event-driven services using RabbitMQ and relational/document databases, and contributed to architecture reviews and engineering standards.", tags: ["NestJS", "Next.js", "AWS", "RabbitMQ", "MySQL", "MongoDB", "Redis"], result: "Modernized core dealer workflows into independently organized services."},
    {name: "Omnichannel Notification Microservice", summary: "Architected an event-driven notification service supporting scheduled campaigns and recipient-level delivery tracking.", details: "Used BullMQ and Redis to support email, SMS, WhatsApp, app push, web push and voice delivery.", tags: ["NestJS", "BullMQ", "Redis", "Event-driven systems"], result: "One delivery service across six channels.", metric: "6 channels"},
  ]},
  { id: "ai", number: "04", name: "Applied AI & automation", subtitle: "Conversational systems · TyrePlex", description: "Real-time voice, LLM-powered workflows, RAG and secure tool-enabled business automation.", projects: [
    {name: "Real-time AI Voice Agent", summary: "Engineered a real-time AI Voice Agent integrating Plivo telephony with Gemini Live API over WebSockets.", details: "Enabled bidirectional audio streaming and location-based routing to dealer stores.", tags: ["Gemini Live API", "Plivo", "WebSockets", "Node.js", "AI Agents"], result: "Voice-driven conversations and location-based call routing."},
    {name: "Enterprise Generative AI Assistant", summary: "Implemented an internal assistant using AWS Bedrock, LLM tool calling and guardrails.", details: "Enabled employees to execute authorized business operations through natural language, with permissions applied to available business actions.", tags: ["AWS Bedrock", "Tool Calling", "LLM Guardrails", "Generative AI"], result: "Natural-language access to authorized business workflows."},
    {name: "WhatsApp Business Process Automation Platform", summary: "Designed and developed a reusable visual workflow builder and event-driven execution engine for orchestrating multi-step business processes through WhatsApp.", details: "Implemented configurable event triggers, conditional branching, runtime variables, AI-powered intent classification, webhook execution and automated lead and ticket creation. Integrated WhatsApp Business inbox and template management using Meta APIs.", tags: ["NestJS", "Workflow Orchestration", "Meta APIs", "Webhooks", "Event-driven Architecture", "AI Intent Classification"], result: "A reusable automation platform on which teams can configure multiple business workflows instead of building one-off integrations for every use case."},
    {name: "Conversational Business Automation Agent", summary: "Built a conversational WhatsApp AI agent to execute business workflows through natural-language interactions, with dealer-level authorization and role-based access controls.", details: "Automated dealer quotation processing as an initial implemented use case: location-based routing, quotation creation, price updates and confirmation.", tags: ["WhatsApp Business API", "AI Agents", "Tool Calling", "RBAC", "Business Automation"], result: "Turns conversations into authorized business actions, with quotation processing as one implemented workflow."},
    {name: "WA Support AI · RAG assistant", summary: "Built a WhatsApp support assistant that retrieves business knowledge through semantic vector search and generates context-aware responses.", details: "LangChain orchestration, OpenAI generation and MongoDB Atlas Vector Search.", tags: ["LangChain", "OpenAI API", "RAG", "MongoDB Atlas", "Docker"], result: "Grounded responses from business knowledge.", code: "https://github.com/ramkrit/wa-support-ai"},
  ]},
  { id: "logistics", number: "05", name: "Logistics & tracking", subtitle: "Operational visibility · Acetech", description: "Real-time location data and delivery lifecycle management for healthcare logistics.", projects: [
    {name: "Real-time Specimen Tracking", summary: "Implemented live courier location tracking to monitor specimen movement and estimate delivery arrival times.", details: "Persisted location updates, tracking events and specimen delivery lifecycle data in Azure Table Storage.", tags: ["NestJS", "Azure Table Storage", "Real-time tracking", "REST APIs"], result: "Improved visibility into specimen movement and delivery status."},
  ]},
];

export const experience = [
  { company: "TyrePlex Technologies and Commerce Pvt. Ltd.", title: "Software Engineer", dates: "Oct 2025 – Present", location: "Gurugram, India", focus: "Automotive SaaS · Finance/ERP · Conversational AI", bullets: [
    "Migrated legacy PHP business workflows to NestJS microservices on AWS.",
    "Engineered real-time voice AI, a reusable WhatsApp workflow orchestration platform and business automation agents, including an internal AWS Bedrock assistant.",
    "Integrated Zoho Books with ERP, reducing manual accounting effort by approximately 90%.",
    "Architected six-channel notification delivery, mentored junior engineers and conducted code reviews."
  ]},
  { company: "Acetech Information Systems Pvt. Ltd.", title: "Senior Software Developer", dates: "Jul 2021 – Sep 2025", location: "Delhi, India", focus: "Healthcare SaaS · NHS workforce · Laboratory management", bullets: [
    "Architected e-Rostering SaaS for UK NHS hospitals, including ESR data integration and automated scheduling.",
    "Delivered enterprise leave, payroll, employee relations, document management and job planning modules.",
    "Integrated BambooHR, DocuSign, Outlook Calendar and Azure AD SSO.",
    "Developed laboratory microservices, IAM, report-request workflows and real-time specimen tracking."
  ]},
];

export const skillGroups = [
  {name: "Backend & APIs", values: ["Node.js", "NestJS", "Express.js", "TypeScript", "JavaScript", "REST APIs", "WebSockets", "Webhooks", "PHP"]},
  {name: "Frontend & full stack", values: ["React.js", "Next.js", "MERN Stack"]},
  {name: "Data & distributed systems", values: ["MySQL", "MongoDB", "Redis", "Apache Kafka", "RabbitMQ", "BullMQ", "Microservices", "Event-driven architecture"]},
  {name: "AI & LLM engineering", values: ["AWS Bedrock", "Gemini Live API", "OpenAI API", "LangChain", "RAG", "AI Agents", "Tool Calling", "Vector Search", "LLM Guardrails"]},
  {name: "Cloud & DevOps", values: ["AWS", "Azure", "Docker", "Git", "Bitbucket"]},
];

export const flagshipProjects = domains.flatMap(domain => domain.projects.filter(project => project.featured).map(project => ({ ...project, domain: domain.name, domainId: domain.id, subtitle: domain.subtitle })));

export const additionalDomains = domains.map(domain => ({ ...domain, id: domain.projects.some(project => project.featured) ? `${domain.id}-additional` : domain.id, projects: domain.projects.filter(project => !project.featured) })).filter(domain => domain.projects.length);
