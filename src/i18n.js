// Traducciones de la app. El español vive en data.js; aquí está el inglés.
// `ui`: textos de interfaz. `seccionTituloEn`: títulos de sección.
// `preguntasEn`: por número de pregunta { text, respuesta }.

export const ui = {
  es: {
    titulo: 'Revisión de Preguntas',
    subtitulo: 'Haz clic en cualquier pregunta para ver explicaciones detalladas.',
    sinAbrir: 'Sin abrir',
    abiertas: 'Abiertas',
    secciones: 'Secciones',
    mostrarTodas: 'Mostrar todas',
    ocultarTodas: 'Ocultar todas',
    irA: 'Ir a',
    filtrar: 'Filtrar',
    limpiar: 'Limpiar',
    mostrarTodasPreguntas: 'Mostrar todas las preguntas',
    respuestaCorrecta: 'Respuesta correcta',
    sinSecciones:
      'No hay secciones seleccionadas. Marca al menos una arriba para ver preguntas.',
    sinLetra: (l) => `No hay preguntas que empiecen con «${l}» en esta pestaña.`,
    todasAbiertas: '¡Has abierto todas las preguntas! 🎉',
    ningunaAbierta:
      'Aún no has abierto ninguna pregunta. Abre alguna en «Sin abrir» y aparecerá aquí.',
    idiomaBtn: 'EN',
    idiomaTitulo: 'Switch to English',
  },
  en: {
    titulo: 'Question Review',
    subtitulo: 'Click any question to see detailed explanations.',
    sinAbrir: 'Unopened',
    abiertas: 'Opened',
    secciones: 'Sections',
    mostrarTodas: 'Show all',
    ocultarTodas: 'Hide all',
    irA: 'Go to',
    filtrar: 'Filter',
    limpiar: 'Clear',
    mostrarTodasPreguntas: 'Show all questions',
    respuestaCorrecta: 'Correct answer',
    sinSecciones:
      'No sections selected. Check at least one above to see questions.',
    sinLetra: (l) => `No questions starting with «${l}» in this tab.`,
    todasAbiertas: "You've opened every question! 🎉",
    ningunaAbierta:
      "You haven't opened any question yet. Open one in «Unopened» and it will appear here.",
    idiomaBtn: 'ES',
    idiomaTitulo: 'Cambiar a español',
  },
}

export const seccionTituloEn = {
  'Sistema de investigación multiagente': 'Multi-agent research system',
  'Herramientas de productividad para desarrolladores':
    'Developer productivity tools',
  'Claude Code para integración continua':
    'Claude Code for continuous integration',
  'Generación de código con Claude Code': 'Code generation with Claude Code',
  'Agente de soporte al cliente': 'Customer support agent',
  'Extracción de datos estructurados': 'Structured data extraction',
  'Patrones de arquitectura de IA conversacional':
    'Conversational AI architecture patterns',
  'Herramientas de IA agéntica': 'Agentic AI tools',
}

export const preguntasEn = {
  1: {
    text: `Production logs show a persistent pattern: requests like "analyze..." are incorrectly routed between the document-analysis tool and the web-search tool.`,
    respuesta: `Rename the web-search tool to extract_web_results and update its description to "processes and returns information obtained from web search and URLs".`,
  },
  2: {
    text: `A document-analysis agent discovers that two credible sources contain conflicting values for a key metric.`,
    respuesta: `Complete the analysis with both numbers, explicitly note the conflict with source attribution, and let the coordinator decide how to reconcile the data before passing it to synthesis.`,
  },
  3: {
    text: `During research, the web-search subagent queries three source categories (industry reports, a patent database, and a news domain). One times out and another returns "0 results".`,
    respuesta: `Distinguish access failures (timeout) that require a retry decision from valid empty results ("0 results") that represent successful queries.`,
  },
  4: {
    text: `After running the system on "Impact of AI on the creative industries", the synthesis covers only visual arts and omits music, literature, and film.`,
    respuesta: `The coordinator's task decomposition is too narrow, assigning subagents work that does not cover all relevant areas.`,
  },
  5: {
    text: `The web-search subagent returns results for only 3 of 5 requested source categories; the other 2 failed by timeout. How should the synthesis agent behave?`,
    respuesta: `Structure the synthesis output with coverage annotations indicating which conclusions are well supported and where gaps exist due to unavailable sources.`,
  },
  6: {
    text: `The web-search and document-analysis agents have completed their tasks and returned results. How should both sets be merged?`,
    respuesta: `The coordinator passes both result sets to the synthesis agent for unified integration.`,
  },
  7: {
    text: `Production monitoring shows inconsistent synthesis quality. When aggregated results are long, the agent loses information in the middle of the context.`,
    respuesta: `Place a summary of key findings at the start of the aggregated input and organize the detailed results with explicit section headings to ease navigation.`,
  },
  8: {
    text: `When researching a broad topic, you observe that the web-search agent and the document-analysis agent produce overlapping work and waste tokens.`,
    respuesta: `The coordinator explicitly partitions the research space before delegating, assigning each agent distinct subtopics or source types.`,
  },
  9: {
    text: `In your system design, you gave the document-analysis agent access to a general-purpose fetch_url tool, but the agent uses it to search instead of downloading documents.`,
    respuesta: `Replace fetch_url with a load_document tool that validates that URLs point to document formats.`,
  },
  10: {
    text: `The document-analysis subagent encounters a corrupt PDF file it cannot process. What is the most effective approach?`,
    respuesta: `Return an error with context to the coordinator agent, letting it decide how to proceed.`,
  },
  11: {
    text: `A document-analysis subagent frequently fails to process files due to transient failures. What is the optimal error-handling strategy?`,
    respuesta: `Implement local recovery in the subagent for transient failures and escalate to the coordinator only the errors it cannot resolve, including the attempted steps and partial results.`,
  },
  12: {
    text: `A colleague proposes that the document-analysis agent send its results directly to the synthesis agent without going through the coordinator. Why is it preferable to keep the coordinator pattern?`,
    respuesta: `The coordinator can observe all interactions, handle errors uniformly, and decide what information each subagent should receive.`,
  },
  13: {
    text: `In testing, you observe that the synthesis agent frequently needs to verify facts by querying the web-search agent again; 85% are simple checks and 15% complex.`,
    respuesta: `Give the synthesis agent a limited-scope verify_fact tool for simple checks, while routing complex verifications through the coordinator to the web-search agent.`,
  },
  14: {
    text: `The web-search subagent times out while researching a complex topic. How should it respond to the coordinator?`,
    respuesta: `Return structured error context to the coordinator including the failure type, the executed query, any partial results, and possible alternative approaches.`,
  },
  15: {
    text: `In testing, the web-search agent's combined output (85K tokens including full pages and reasoning) overwhelms the synthesis agent.`,
    respuesta: `Modify the upstream agents to return structured data (key facts, citations, relevance scores) instead of verbose content and reasoning.`,
  },
  16: {
    text: `The agent needs to replace a variable name userData with userProfile in a file, with 23 occurrences.`,
    respuesta: `Use Edit with the replace_all: true parameter to replace all occurrences of 'userData' with 'userProfile' in a single operation.`,
  },
  17: {
    text: `A custom skill called 'generate-api-endpoint' needs to create files in isolation, without polluting the main context.`,
    respuesta: `Define the skill with context:fork so it runs in a context fork, and include an argument-hint describing what information the user must provide when invoking it.`,
  },
  18: {
    text: `The agent needs to find all TypeScript files that contain middleware implementations.`,
    respuesta: `Use Grep with a regex pattern like 'req,\\s*res,\\s*next|@Middleware|Middleware' filtered by type 'ts' to search the three patterns simultaneously in TypeScript files.`,
  },
  19: {
    text: `A team has three levels of CLAUDE.md configuration: a global user one, a project one, and one in src/legacy/.`,
    respuesta: `The src/legacy/ CLAUDE.md takes precedence over higher levels for its specific context, allowing minor changes without tests.`,
  },
  20: {
    text: `A developer needs the agent to generate a complete React component with several files, following the project's conventions.`,
    respuesta: `Use Glob to find similar existing components, Read to understand their structure and patterns, and then generate the new files following the discovered conventions.`,
  },
  21: {
    text: `A developer wants to create a custom skill that generates React components, without access to Bash or MCP due to security requirements.`,
    respuesta: `Use allowed-tools in the skill definition to explicitly list only Read, Write, Edit, and Glob, excluding Bash and MCP tools.`,
  },
  22: {
    text: `A project needs to configure a PostgreSQL database MCP server with sensitive credentials that each developer must be able to provide locally.`,
    respuesta: `Use environment-variable substitution in .mcp.json, referencing the credentials as \${DB_PASSWORD} that each developer defines in their local environment.`,
  },
  23: {
    text: `A project has a Bitbucket MCP server configured for repository management. Where should this configuration be stored?`,
    respuesta: `In the .mcp.json file at the project root, separate from CLAUDE.md (behavior instructions) and .claude/rules/ (path-bound rules).`,
  },
  24: {
    text: `A developer is investigating a complex bug that requires analyzing logs, traversing multiple files, and reviewing configurations, without polluting the main context.`,
    respuesta: `Delegate the investigation to a subagent that explores the files and writes its findings to a scratchpad file, protecting the main agent's context.`,
  },
  25: {
    text: `An engineer is working on an extended refactoring session that has consumed a lot of context. They need to keep the key conventions without losing the ability to keep working.`,
    respuesta: `Save the key conventions to /memory for persistence across sessions, and use /compact to free operational context without losing the fundamental guidelines.`,
  },
  26: {
    text: `The agent tries to use Edit to replace a block of code in a file, but it fails because the old_string is not unique in the file.`,
    respuesta: `Use Read to load the whole file, apply the changes mentally, and then use Write to rewrite the entire file with the modifications.`,
  },
  27: {
    text: `A team configures Claude Code for a monorepo with three packages: packages/api (REST), packages/web (React), packages/shared (with import restrictions).`,
    respuesta: `Create files in .claude/rules/ with glob patterns like 'packages/api/**' for REST, 'packages/web/**' for React, and 'packages/shared/**' for the import restrictions.`,
  },
  28: {
    text: `An engineer asks the agent to explore a microservices repository with 15 services to build a dependency map.`,
    respuesta: `Delegate the exploration to a subagent that investigates the 15 services, writes its findings to a scratchpad file, and then the main agent reads the scratchpad to synthesize the map.`,
  },
  29: {
    text: `An engineer has just joined a project with more than 2,000 files and needs to locate the authentication modules.`,
    respuesta: `Use Grep to search for patterns like 'authenticate' or 'login' → Read the most relevant files → Grep again with discovered terms → Read to dig deeper.`,
  },
  30: {
    text: `The team has configured a Jira MCP server and a Confluence one in the .mcp.json file, in addition to the filesystem MCP. Which tool should the agent use to read a local file?`,
    respuesta: `The built-in Read tool, since built-in tools take preference over MCP tools with similar functionality.`,
  },
  31: {
    text: `Your team uses Claude Code to generate code suggestions, but you notice a confirmation-bias pattern when it reviews its own outputs.`,
    respuesta: `Run a second independent instance of Claude Code to review the changes without access to the generator's reasoning.`,
  },
  32: {
    text: `Your automated review generates test-case suggestions for each PR. Reviewing the suggestions, you notice they duplicate existing tests.`,
    respuesta: `Include the existing test file in the context so Claude can determine which scenarios are already covered.`,
  },
  33: {
    text: `Your automated reviews find real issues, but developers ignore the findings due to inconsistency in the output format.`,
    respuesta: `Add 3-4 few-shot examples showing the exact required format: identified issue, location in the code, concrete fix suggestion.`,
  },
  34: {
    text: `Your pipeline script runs \`claude "Analyze this pull request for security issues"\` but it hangs waiting for user input.`,
    respuesta: `Add the -p flag: claude -p "Analyze this pull request for security issues".`,
  },
  35: {
    text: `Your automated code review averages 15 findings per pull request, and developers are slow to triage them. You don't want to filter findings.`,
    respuesta: `Require Claude to include its justification and confidence estimate directly in each finding.`,
  },
  36: {
    text: `After an initial automated review identifies 12 findings, a developer makes commits addressing some. The next review repeats the same findings.`,
    respuesta: `Include the findings from previous reviews in the context and instruct Claude to report only new or still-unresolved issues.`,
  },
  37: {
    text: `Your CI pipeline includes two Claude-based code-review modes: a fast pre-merge one and a deep nightly analysis. Which is a candidate for the Message Batches API?`,
    respuesta: `Only the deep analysis.`,
  },
  38: {
    text: `Your automated code-review system shows severity ratings with a high false-positive rate on style, naming, and documentation.`,
    respuesta: `Temporarily disable the categories with a high false-positive rate (style, naming, documentation) and keep only the high-precision categories while the prompts are improved.`,
  },
  39: {
    text: `Your CI pipeline runs the Claude Code CLI (in --print mode) using CLAUDE.md. You need structured findings to post inline comments on PRs.`,
    respuesta: `Use the CLI flags --output-format json and --json-schema to force structured findings, then parse the output to post inline comments via the GitHub API.`,
  },
  40: {
    text: `Your code-review component is iterative: Claude analyzes the changed file, calls tools, and continues the analysis. Why does it not work with the Message Batches API?`,
    respuesta: `The asynchronous model cannot execute tools during a request and return results for Claude to continue the analysis.`,
  },
  41: {
    text: `The analysis of your automated code review shows large differences in precision by category. What immediate action should you take?`,
    respuesta: `Temporarily disable the categories with a high false-positive rate (style, naming, documentation) and keep only the high-precision categories while the prompts are improved.`,
  },
  42: {
    text: `Your automated review analyzes comments and docstrings. The current prompt instructs it to flag "misleading" comments but produces many false positives.`,
    respuesta: `Specify explicit criteria: flag comments only when the behavior they claim contradicts the actual behavior of the code.`,
  },
  43: {
    text: `Your team wants to reduce API costs for automated analysis. Currently everything runs with synchronous calls.`,
    respuesta: `Use batch processing only for technical-debt reports; keep synchronous calls for pre-merge checks.`,
  },
  44: {
    text: `Your CI/CD system runs three Claude-based analyses: (1) style checks on PRs, (2) nightly test generation, (3) weekly security audits.`,
    respuesta: `Use synchronous calls for PR style checks; use the Message Batches API for weekly security audits and nightly test generation.`,
  },
  45: {
    text: `A pull request changes 14 files in an inventory-tracking module. A single review pass dilutes the model's attention.`,
    respuesta: `Split into focused passes: review each file individually for local issues, then run a separate integration-oriented pass to examine data flows across files.`,
  },
  46: {
    text: `You want to create a custom /review slash command that runs the team review checklist and is available to all developers.`,
    respuesta: `In the project repository under .claude/commands/.`,
  },
  47: {
    text: `Your team has used Claude Code for months. Recently, three new developers don't receive a behavior guideline that the original ones do.`,
    respuesta: `The guideline is in the original developers' user-level ~/.claude/CLAUDE.md files, not in the project's .claude/CLAUDE.md. Move the instruction to the project-level file so all team members receive it.`,
  },
  48: {
    text: `Your team created an /analyze-codebase skill that performs deep code analysis, but its bulky output pollutes the main session.`,
    respuesta: `Add context: fork in the skill frontmatter to run the analysis in an isolated subagent context.`,
  },
  49: {
    text: `You asked Claude Code to implement a function that transforms API responses, and the prose requirements produce ambiguous results.`,
    respuesta: `Provide 2-3 concrete input-output examples showing the expected transformation for representative API responses.`,
  },
  50: {
    text: `Your team uses a /commit skill in .claude/skills/commit/SKILL.md. A developer wants a personal variant without affecting the team.`,
    respuesta: `Create a personal version under ~/.claude/skills/ with a different name, for example, /my-commit.`,
  },
  51: {
    text: `Your team created a /migration skill that generates database migration files. Problems: missing arguments, leakage of prior context, and destructive operations.`,
    respuesta: `Add argument-hint in the frontmatter to request required parameters, use context: fork to isolate execution, and restrict allowed-tools to file-write operations.`,
  },
  52: {
    text: `You discover that including 2-3 complete endpoint-implementation examples as reference improves generation quality, but always loading them pollutes the context in unrelated tasks.`,
    respuesta: `Create a skill that references the endpoint examples and contains pattern-following instructions, invoked on demand via a slash command.`,
  },
  53: {
    text: `Your team's CLAUDE.md grew beyond 500 lines mixing testing, API, formatting, and deployment conventions. How should you organize it?`,
    respuesta: `Create separate Markdown files in .claude/rules/, each covering one topic (for example, testing.md, api-conventions.md).`,
  },
  54: {
    text: `Your codebase contains areas with different coding conventions: UI components follow some rules, test files others, and API endpoints others.`,
    respuesta: `Create rule files under .claude/rules/ with YAML frontmatter specifying glob patterns to apply conventions conditionally based on file paths.`,
  },
  55: {
    text: `Your team wants to add a GitHub MCP server to search PRs and check status of checks. What is the idiomatic approach?`,
    respuesta: `Add the server to the project's .mcp.json using environment-variable substitution (\${GITHUB_TOKEN}) for authentication and document the required environment variable in the project README.`,
  },
  56: {
    text: `You've been assigned to restructure your team's monolithic application into microservices. What is the best initial strategy?`,
    respuesta: `Switch to planning mode to explore the codebase, understand dependencies, and design the implementation approach before making changes.`,
  },
  57: {
    text: `Your CLAUDE.md has grown to more than 400 lines containing coding standards, testing conventions, and workflow guidance (PR, deploy, migrations).`,
    respuesta: `Keep the universal standards in CLAUDE.md and create Skills for workflow-specific guidance (PR review, deployment, migrations) with trigger keywords.`,
  },
  58: {
    text: `You need to add Slack as a new notification channel. The existing codebase has several possible approaches (webhooks, bot tokens, Slack Apps).`,
    respuesta: `Switch to planning mode to explore integration options and architectural implications, then present a recommendation before implementation.`,
  },
  59: {
    text: `You create a custom /explore-alternatives skill your team uses for brainstorming. The discussions pollute the main history.`,
    respuesta: `Add context: fork in the skill frontmatter.`,
  },
  60: {
    text: `You are adding error-handling wrappers around external API calls. Phase 1: discovery (verbose output). Phase 2: design. Phase 3: implementation.`,
    respuesta: `Use an Explore subagent for Phase 1 to isolate the verbose discovery output and return a summary, then continue Phases 2-3 in the main conversation.`,
  },
  61: {
    text: `Production metrics show that when resolving complex billing disputes or multi-order returns, customer satisfaction scores are 15% lower than for simple cases, even when the resolution is technically correct. Root-cause analysis shows the agent provides accurate solutions but explains the rationale inconsistently: sometimes omitting relevant policy details, sometimes missing timeline information or next steps. The specific context gaps vary case by case. You want to improve solution quality without adding human oversight. Which approach is most effective?`,
    respuesta: `Add a self-critique stage where the agent evaluates a draft response for completeness, ensuring it resolves the customer's problem, includes relevant context, and anticipates follow-up questions.`,
  },
  62: {
    text: `During testing, you notice the agent frequently calls get_customer when users ask about an order status, although lookup_order would be more appropriate. What should you check first to address this issue?`,
    respuesta: `Check the tool descriptions to ensure they clearly differentiate each tool's purpose.`,
  },
  63: {
    text: `You are implementing the agent loop for your support agent. After each call to the Claude API, you must decide whether to continue the loop (execute the requested tools and call Claude again) or stop (present the final response to the customer). What determines this decision?`,
    respuesta: `Check the stop_reason field in Claude's response: continue if it is tool_use and stop if it is end_turn.`,
  },
  64: {
    text: `Production logs show that for simple requests like "refund for order #1234", your agent resolves the issue in 3–4 tool calls with 91% success. But for complex requests like "I was charged twice, my discount wasn't applied, and I want to cancel", the agent averages more than 12 tool calls with only 54% success, often investigating issues sequentially and fetching redundant customer data for each. Which change most effectively improves handling of complex requests?`,
    respuesta: `Decompose the request into separate issues, then investigate each in parallel using shared customer context before synthesizing a final resolution.`,
  },
  65: {
    text: `Your agent reaches 55% first-contact resolution, well below the 80% target. Logs show it escalates simple cases (standard replacements for damaged goods with photo evidence) while trying to autonomously handle complex situations that require policy exceptions. What is the most effective way to improve escalation calibration?`,
    respuesta: `Add explicit escalation criteria to the system prompt with few-shot examples showing when to escalate versus resolve autonomously.`,
  },
  66: {
    text: `Production logs show the agent misinterprets your MCP tool outputs: Unix timestamps from get_customer, ISO 8601 dates from lookup_order, and numeric status codes (1=pending, 2=shipped). Some tools are third-party MCP servers you cannot modify. Which data-format normalization approach is most maintainable?`,
    respuesta: `Use a PostToolUse hook to intercept the tool outputs and apply format transformations before the agent processes them.`,
  },
  67: {
    text: `After calling get_customer and lookup_order, the agent has all available system data but still faces uncertainty. Which situation is the most justified trigger for calling escalate_to_human?`,
    respuesta: `A customer requests price matching with a competitor. Your policies allow price adjustments for price drops on your own site within 14 days, but say nothing about competitor prices. The agent should escalate for policy interpretation.`,
  },
  68: {
    text: `Production logs show a consistent pattern: when customers include the word "account" in their message (e.g., "I want to check my account for an order I made yesterday"), the agent calls get_customer first 78% of the time. When customers phrase similar requests without "account" (e.g., "I want to check an order I made yesterday"), it calls lookup_order first 93% of the time. The tool descriptions are clear and unambiguous. What is the most likely root cause of this discrepancy?`,
    respuesta: `The system prompt contains keyword-sensitive instructions that drive behavior based on terms like "account", creating unintended tool-selection patterns.`,
  },
  69: {
    text: `Production logs show the agent sometimes chooses get_customer when lookup_order would be more appropriate, especially for ambiguous queries like "I need help with my recent purchase." You decide to add few-shot examples to the system prompt to improve tool selection. Which approach addresses the problem most effectively?`,
    respuesta: `Add 4–6 examples focused on ambiguous scenarios, each with the rationale for why one tool was chosen over plausible alternatives.`,
  },
  70: {
    text: `Your get_customer tool returns all matches when searching by name. Currently, when there are multiple results, Claude chooses the customer with the most recent order, but production data shows this selects the wrong account 15% of the time for ambiguous matches. How should you address this?`,
    respuesta: `Instruct Claude to request an additional identifier (email, phone, or order number) when get_customer returns multiple matches before taking any customer-specific action.`,
  },
  71: {
    text: `Production logs show that in 12% of cases your agent skips get_customer and calls lookup_order directly using only the name provided by the customer, which sometimes leads to misidentified accounts and incorrect refunds. Which change most effectively fixes this reliability problem?`,
    respuesta: `Add a programmatic precondition that blocks lookup_order and process_refund until get_customer returns a verified customer identifier.`,
  },
  72: {
    text: `Production logs show a pattern: customers reference specific amounts (e.g., "the 15% discount I mentioned"), but the agent responds with incorrect values. Investigation shows these details were mentioned more than 20 turns ago and condensed into vague summaries like "promotional pricing was discussed". Which solution is most effective?`,
    respuesta: `Extract transactional facts (amounts, dates, order numbers) into a persistent "case facts" block included in every prompt outside the summarized history.`,
  },
  73: {
    text: `Production logs show the agent frequently calls get_customer when users ask about orders (e.g., "check my order #12345") instead of calling lookup_order. Both tools have minimal descriptions ("Gets customer information" / "Gets order details") and accept similar identifier formats. What is the most effective first step to improve tool-selection reliability?`,
    respuesta: `Expand each tool's description to include input formats, example queries, edge cases, and boundaries explaining when to use it versus similar tools.`,
  },
  74: {
    text: `Production metrics show your agent averages more than 4 API cycles per resolution. Analysis reveals that Claude frequently requests get_customer and lookup_order in separate sequential turns even when both are needed initially. What is the most effective way to reduce the number of cycles?`,
    respuesta: `Instruct Claude in the prompt to batch tool requests in a single turn and return all results together before the next API call.`,
  },
  75: {
    text: `Your agent handles single-topic requests with 94% accuracy (e.g., "I need a refund for order #1234"). But when customers include multiple topics in one message (e.g., "I need a refund for order #1234 and I also want to update the shipping address for order #5678"), tool-selection accuracy drops to 58%. The agent typically resolves only one topic or mixes parameters between requests. Which approach most effectively improves reliability for multi-topic requests?`,
    respuesta: `Add few-shot examples to the prompt demonstrating correct reasoning and tool sequencing for multi-topic requests.`,
  },
  76: {
    text: `Your extraction pipeline processes medical documents. You implement the JSON Schema with tool_use and tool_choice configured. A developer asks whether they should use tool_choice: "any" or force a specific tool.`,
    respuesta: `tool_choice: "any" forces Claude to use some tool among those available but lets it choose which, whereas forcing a specific tool removes the choice and guarantees it uses exactly that tool.`,
  },
  77: {
    text: `A developer on your team needs to extract structured data from documents using Claude from the command line during local development and testing, without writing full integration code.`,
    respuesta: `Use --output-format json combined with --json-schema to define the expected output structure.`,
  },
  78: {
    text: `Your system extracts purchase-order data. You implemented validation, and when extraction fails validation (e.g., subtotals don't add up to the total), you need to correct the data. The team debates whether to resend only the error or the full context.`,
    respuesta: `Apply the extract→validate→retry-with-feedback pattern: resend to Claude the original extraction together with the specific validation errors so it corrects them.`,
  },
  79: {
    text: `You are designing the JSON Schema to extract data from legal contracts. Some contracts specify a renewal date and others do not include it. Additionally, certain contracts mention a legal jurisdiction that may be ambiguous or illegible in the scanned document.`,
    respuesta: `Make both fields required: fecha_renovacion with type: ["string", "null"] for legitimate absence, and jurisdiccion as an enum that includes known values plus "unclear" for ambiguous cases.`,
  },
  80: {
    text: `You need to process 10,000 corporate expense receipts to extract structured data. The budget is limited and you don't need the results in real time; processing can take up to 24 hours.`,
    respuesta: `Use the Message Batches API, which offers 50% cost savings, using custom_id to correlate each receipt with its result.`,
  },
  81: {
    text: `You are implementing Pydantic validation for data extracted from medical prescriptions. You need to validate that: (1) the JSON structure is correct, (2) the doses are within safe ranges, and (3) there are no dangerous interactions between medications.`,
    respuesta: `Use the Pydantic model for structural validation (types, required fields), field validators for dose ranges (simple semantics), and model validators for drug interactions (complex semantics).`,
  },
  82: {
    text: `You design a JSON Schema to extract information from tax forms. The "estado_civil" field can be "soltero", "casado", "divorciado", or "viudo", but some forms use non-standard terminology like "separado legalmente" or abbreviations. The "deducciones_adicionales" field is free text that sometimes does not exist on the form.`,
    respuesta: `estado_civil as an enum: ["soltero", "casado", "divorciado", "viudo", "other"] with an additional estado_civil_raw field for the original value, and deducciones_adicionales as required with type: ["string", "null"].`,
  },
  83: {
    text: `A client asks you to implement an extraction system that automatically determines when a document requires human review. The system processes credit applications and currently sends ALL documents to review, creating a bottleneck.`,
    respuesta: `Implement confidence calibration where the model reports its confidence per field, combined with business rules that define which critical fields require high confidence for auto-approval.`,
  },
  84: {
    text: `You extract data from lease agreements that vary widely in format: some are formal legal documents, others are informal handwritten agreements, and some are emails with rental terms. The model struggles with the less-structured formats.`,
    respuesta: `Use few-shot examples that show successful extractions from different document formats, including informal arrangements and format variations.`,
  },
  85: {
    text: `Your pipeline extracts financial data from annual reports. In testing, you observe that Claude correctly extracts the JSON structure but makes errors such as: reporting revenue of "$5.2 million" as 5200000 when the document says "$5.2 billion", or assigning an expense to Q3 when it belongs to Q4.`,
    respuesta: `These are semantic errors; they are mitigated with Pydantic-based validation that includes semantic validators in addition to structural validation.`,
  },
  86: {
    text: `Your system extracts financial statements and a document says: "Total revenue was $12.5 million, comprised of $8.2M in domestic sales, $3.1M in exports, and $1.8M in services". The sum of the components ($13.1M) does not match the stated total ($12.5M).`,
    respuesta: `Include stated_total ($12.5M), calculated_total ($13.1M), and a conflict_detected: true flag so the downstream system or a human can resolve it.`,
  },
  87: {
    text: `Your extraction pipeline has 5 stages. The architect asks you to order the stages correctly for a robust pipeline that processes insurance documents.`,
    respuesta: `Document Ingestion → Metadata Extraction → Data Extraction → Validation → Enrichment → Output`,
  },
  88: {
    text: `You process invoices from multiple countries. The documents contain dates like "05/03/2026", "March 5, 2026", "5 de marzo de 2026" and amounts like "$5,200.00", "€4.200,00", "MXN 15,000". You need a consistent format in the output.`,
    respuesta: `Convert dates to ISO 8601, amounts to a numeric value plus a separate currency code, and percentages to a decimal value (e.g., 0.15).`,
  },
  89: {
    text: `Your team builds a pipeline that extracts information from PDF invoices. The system must return data in JSON format with fields such as invoice number, date, total amount, and line items. Some developers propose using a prompt that asks Claude to respond in JSON, while others suggest using tool_use with a defined JSON Schema.`,
    respuesta: `Use tool_use with a JSON Schema that defines the expected structure, since it guarantees syntactic correctness of the output.`,
  },
  90: {
    text: `Your extraction system processes three document types: invoices (70% of volume), contracts (20%), and internal memos (10%). The aggregate metrics show 97% overall accuracy. However, an auditor questions whether this metric is reliable.`,
    respuesta: `The 97% aggregate accuracy may hide that memos have 40% errors; you should use stratified sampling, evaluating accuracy by document type.`,
  },
  91: {
    text: `Your remove_team_member tool uses a dry_run: boolean parameter to preview impacts before executing. Production monitoring shows the agent skips the preview step and calls directly with dry_run=false. You need to ensure that every removal is preceded by a preview that the user explicitly confirms. What is the most reliable approach?`,
    respuesta: `Replace it with two tools: preview_remove_member returns the impact details and a single-use confirmation token; execute_remove_member requires that token, binding execution to the preview.`,
  },
  92: {
    text: `Production monitoring shows your search_catalog tool fails 12% of the time: 8% are network timeouts that succeed on retry, and 4% are query-syntax errors that never succeed. Currently both error types are returned identically, causing wasted retries. How should you modify the tool's error handling?`,
    respuesta: `Implement automatic retry with backoff for network timeouts within the tool; return syntax errors immediately with parameter-validation details.`,
  },
  93: {
    text: `Over several turns discussing investment strategy, a user stated "I have a very low risk tolerance" and then "I want to maximize my returns." Now they ask: "What should I invest in?" Which approach best ensures the recommendation aligns with the user's true priority?`,
    respuesta: `Surface the contradiction and ask the user to clarify what matters most.`,
  },
  94: {
    text: `Users refine playlist preferences over multiple turns. Two messages after a user said "I love jazz," Claude asks "What genres do you enjoy?" What is the most likely cause?`,
    respuesta: `Your application is not including previous messages in the messages array.`,
  },
  95: {
    text: `After a 40-minute cooking session, the conversation reaches 78,000 tokens. The history includes allergies, recipe scaling, clarified cooking terms, and general discussion. You must reduce tokens while preserving important information. Which approach best balances preservation with token reduction?`,
    respuesta: `Extract critical structured data (allergies, quantities, preferences), summarize the general discussion, and keep the recent exchanges verbatim.`,
  },
  96: {
    text: `Users report that during extended conversations the assistant loses track of previous topics and preferences. Your current implementation keeps only the last 25 message pairs. What is the most effective solution?`,
    respuesta: `Hybrid approach: summarize older messages while keeping recent ones verbatim.`,
  },
  97: {
    text: `Users report that latency increases and costs rise when conversations exceed 50 turns. What is the main cause?`,
    respuesta: `The entire conversation history is included with every API request.`,
  },
  98: {
    text: `After three months of weekly sessions, the conversation history grows to 85,000 tokens. When a user asks "What did we conclude about the isolation issue?", the assistant gives generic answers instead of referencing previous discussions. What is the most effective approach?`,
    respuesta: `Semantic embeddings with retrieval of relevant exchanges.`,
  },
  99: {
    text: `During QA testing, Claude follows the system prompt guidelines for the first 10–15 turns, but later responses drift. The conversation is still within token limits. What is the best solution?`,
    respuesta: `Insert user-role messages reinforcing the guidelines at conversation breakpoints.`,
  },
  100: {
    text: `Your AI tutor has a 2,800-token system prompt that defines teaching methodology and adaptation rules. After 12 turns, the assistant starts ignoring proficiency levels. What is the most effective fix?`,
    respuesta: `Replace verbose rules with few-shot examples that demonstrate adaptation by proficiency level.`,
  },
  101: {
    text: `Your assistant must maintain an enthusiastic tone, explain its reasoning, and ask clarifying questions. Where should these behavior guidelines be defined?`,
    respuesta: `In the system prompt.`,
  },
  102: {
    text: `Users report repetitive response openings like "Sure!" and "Happy to help!" What is the most effective approach?`,
    respuesta: `Prefill a partial assistant message with a direct response opening.`,
  },
  103: {
    text: `A webhook notifies your system that a user's package has shipped while the user is actively chatting. You want the assistant to incorporate this naturally into its next response. What is the best approach?`,
    respuesta: `Prepend the status update as a prefix to the user's next message.`,
  },
  104: {
    text: `Users frequently send requests like "Book a venue for the party." The assistant asks 4+ clarifying questions, causing 35% abandonment. Which approach best improves the balance?`,
    respuesta: `State assumptions explicitly and proceed, inviting corrections.`,
  },
  105: {
    text: `Your assistant uses a system prompt with a contractor persona. The initial turns follow the rules, but by turn 7 the assistant gives generic advice. The conversation length is only 2,500 tokens. What is the most likely cause?`,
    respuesta: `The assistant's accumulated responses dilute the influence of the system prompt.`,
  },
  106: {
    text: `Users make vague requests like "Can you help with the report?" The assistant responds by asking multiple questions (which report? what help? what's the deadline?), causing 40% abandonment. What is the best solution?`,
    respuesta: `Make reasonable assumptions, state them explicitly, and offer adjustments.`,
  },
  107: {
    text: `You are designing an agent that coordinates flight bookings. The agent has access to 18 different tools: search flights, filter by airline, filter by price, filter by schedule, filter by stops, sort results, paginate results, search hotels, search cars, search insurance, calculate miles, check visa, query weather, search restaurants, book flight, book hotel, book car, and confirm itinerary. During testing, you notice Claude frequently selects incorrect tools or ignores relevant ones. What is the most likely cause of this behavior and how should you resolve it?`,
    respuesta: `Reduce the number of tools by consolidating related functionality (e.g., a single search_flights tool with filter parameters) to keep 4-5 well-defined tools per domain.`,
  },
  108: {
    text: `You are implementing a financial agent that can execute bank transfers. The security team requires that transfers over $10,000 NEVER be allowed without a supervisor's approval. A junior developer proposes adding this instruction to the system prompt: 'Never execute transfers greater than $10,000 without requesting supervisor approval.' Why is this implementation insufficient and what is the correct alternative?`,
    respuesta: `Implement a PreToolUse hook that intercepts calls to the transfer tool and deterministically blocks any amount over $10,000, because prompt instructions are probabilistic (~90%) while hooks offer a 100% guarantee.`,
  },
  109: {
    text: `You are building a multi-agent system with a hub-and-spoke architecture to manage e-commerce orders. The coordinator agent delegates to three subagents: inventory_agent, payment_agent, and shipping_agent. You notice shipping_agent fails because it has no information about the product or the customer address, data that inventory_agent does have. What is the root cause and the correct solution according to multi-agent design patterns?`,
    respuesta: `The coordinator must pass explicit context to shipping_agent via the task tool, including the product data and address obtained from the other subagents, since in hub-and-spoke the subagents have isolated context.`,
  },
  110: {
    text: `You are designing an MCP tool for an agent to execute SQL queries on a production database. A user could request 'delete all records from the inactive customers table'. The team needs a mechanism that prevents accidental execution of destructive operations. Which design pattern should you implement for destructive operations?`,
    respuesta: `Implement the token-bound pattern: first a preview operation that shows which records would be affected and generates a temporary token, then require that token to execute the actual destructive operation.`,
  },
  111: {
    text: `Your team is implementing the agentic loop of a technical-support assistant. The current loop sends the user message, receives Claude's response, and shows the result to the user. However, the agent never executes the available tools (search knowledge base, create ticket, escalate case) and only responds with text. What component is missing in the agentic-loop implementation?`,
    respuesta: `The verification of stop_reason in the response is missing: if it is tool_use, the requested tools must be executed and the results sent back to Claude to continue the loop until end_turn is received.`,
  },
  112: {
    text: `You are defining an AgentDefinition for a subagent that manages inventory in a warehouse system. This subagent must be able to query stock, update quantities, and generate reports, but must NOT have access to billing or personnel-management tools that exist in the system. Which AgentDefinition property is critical to implement this restriction and why?`,
    respuesta: `allowed_tools: explicitly define only the inventory tools (query_stock, update_quantity, generate_report), applying the principle of least privilege, ensuring the agent cannot access tools outside its domain.`,
  },
  113: {
    text: `Your agent uses a generic fetch_url tool that can download any URL. In production, you observe that Claude sometimes uses it to download executables, access internal server URLs, or make requests to unauthorized APIs. The team needs to mitigate these risks. Which combination of strategies is most effective to solve this problem?`,
    respuesta: `Replace fetch_url with specialized tools (load_document, fetch_product_page) and add a PreToolUse hook that programmatically validates the allowed domains and content types.`,
  },
  114: {
    text: `A subagent in your multi-agent system fails while trying to process a payment because the customer's card was declined for insufficient funds. The coordinator receives a generic 'Payment failed' error and cannot determine whether it should retry, request another card, or escalate to support. How should the subagent's error be structured to allow intelligent coordinator decisions?`,
    respuesta: `Return a structured error with fields: status ('failure'), failure_type ('business_rule'), partial_results (attempt data), alternative_approaches (['request_different_card', 'offer_payment_plan', 'escalate_to_support']).`,
  },
  115: {
    text: `You are designing an MCP tool called search_employees for an HR agent. The tool searches for employees by name, department, or ID. You need to write the tool description so Claude selects and uses it correctly. Which description follows tool-design best practices?`,
    respuesta: `'Searches for active employees by name (partial or full), department (3-letter code, e.g., "ENG", "MKT"), or employee_id (numeric). Returns a maximum of 20 results with: name, department, title, hire date. Does not include salary information or sensitive data.' — Include formats, examples, and limits.`,
  },
  116: {
    text: `Your agent has a PostToolUse hook that processes responses from an external pricing API. The API returns prices in different formats depending on the provider: '1,234.56', '1234.56', '$1,234.56', '1.234,56' (European format). The agent needs to work with consistent data to compare prices. What is the correct use of a PostToolUse hook in this scenario?`,
    respuesta: `Use the PostToolUse hook to normalize all price formats to a standard numeric format (e.g., 1234.56) before Claude processes the response, ensuring deterministic consistency.`,
  },
  117: {
    text: `You are implementing an MCP server that exposes data from a product catalog. The agent's users frequently need to know the available categories, the valid SKU formats, and the pricing structure before performing searches. Currently, the agent makes multiple exploratory tool calls to discover this information. Which MCP mechanism should you use to expose this static reference information?`,
    respuesta: `Use MCP Resources to expose category catalogs, SKU schemas, and pricing structures as reference data accessible without executing actions, reducing unnecessary tool calls.`,
  },
  118: {
    text: `Your multi-agent system has a coordinator_agent that delegates research to a research_agent. The research_agent must search 3 sources (internal database, external API, PDF documents) and synthesize the results. The coordinator needs to verify that the synthesis covers all the consulted sources. What pattern should the research_agent implement so the coordinator can verify the completeness of the synthesis?`,
    respuesta: `The research_agent must include coverage annotations in its synthesis output, explicitly indicating which sources were consulted, which contributed data, and which had no relevant results.`,
  },
  119: {
    text: `You are building an agent that manages a CI/CD pipeline. The agent has tools for: run_tests, deploy_to_staging, deploy_to_production, and rollback. A critical risk is that the agent could try deploy_to_production without having run run_tests or without a successful staging deploy first. Which design pattern prevents this out-of-sequence execution?`,
    respuesta: `Implement programmatic preconditions: deploy_to_staging verifies that run_tests has passed, and deploy_to_production verifies that deploy_to_staging was successful, blocking execution if the prerequisites are not met.`,
  },
  120: {
    text: `Your query_inventory MCP tool returns an error when the provided warehouse_id does not exist in the system. It currently returns: {"error": "Warehouse not found"}. The agent retries the same call indefinitely without being able to resolve the problem. How should you structure the MCP error response so the agent handles the failure intelligently?`,
    respuesta: `Return isError:true with a structured error that includes errorCategory ('validation'), isRetryable (false), message ('Warehouse ID WH-999 not found'), and partial_results with the list of valid warehouse IDs.`,
  },
  121: {
    text: `A developer is debugging a complex agent that fails intermittently. The agent session has a long history of successful interactions before the failure point. The developer wants to reproduce the bug without replaying the whole conversation from the start, and also wants to test a prompt variation without affecting the original session. Which session-management mechanisms should they use to achieve both goals?`,
    respuesta: `Use --resume to continue from the exact failure point and reproduce the bug, and fork_session to create an independent copy where the prompt variation can be tested without affecting the original session.`,
  },
}
