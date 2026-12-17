import type { Tech } from './content';

export type LearningResource = { kind: string; title: string; url: string; note: string };
export type TopicLearningContent = {
  overview: string;
  whyItMatters: string;
  concepts: string[];
  practice: string;
  exercise: string;
  learningPoints: string[];
  resources: LearningResource[];
};

const profiles: Record<string, { focus: string; resource: LearningResource[] }> = {
  ai: { focus: 'AI applications', resource: [
    {kind:'COURSE',title:'Hugging Face Learn',url:'https://huggingface.co/learn',note:'Practical courses on transformers, agents and model tooling'},
    {kind:'DOCUMENTATION',title:'OpenAI API documentation',url:'https://developers.openai.com/api/docs',note:'Model APIs, structured outputs and tool use'},
    {kind:'ENGINEERING',title:'Anthropic Engineering',url:'https://www.anthropic.com/engineering',note:'Research-backed patterns for building reliable AI systems'}
  ]},
  ml: { focus: 'machine learning', resource: [
    {kind:'DOCUMENTATION',title:'Scikit-learn User Guide',url:'https://scikit-learn.org/stable/user_guide.html',note:'Preprocessing, estimators, pipelines and model evaluation'},
    {kind:'COURSE',title:'Google Machine Learning Crash Course',url:'https://developers.google.com/machine-learning/crash-course',note:'Practical lessons and interactive exercises'},
    {kind:'DOCUMENTATION',title:'PyTorch Tutorials',url:'https://pytorch.org/tutorials/',note:'Training and evaluating neural networks'},
    {kind:'COURSE',title:'Coddy — Supervised Learning syllabus',url:'https://coddy.tech/landing/supervised-learning',note:'Reference syllabus for supervised learning concepts, challenges and knowledge checks'}
  ]},
  kubernetes: { focus: 'cloud-native infrastructure', resource: [
    {kind:'DOCUMENTATION',title:'Kubernetes Documentation',url:'https://kubernetes.io/docs/home/',note:'Concepts, tasks and API references'},
    {kind:'LABS',title:'Kubernetes Tutorials',url:'https://kubernetes.io/docs/tutorials/',note:'Guided cluster and workload exercises'}
  ]},
  cloud: { focus: 'cloud infrastructure', resource: [
    {kind:'DOCUMENTATION',title:'AWS Well-Architected Framework',url:'https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html',note:'Operational excellence, security, reliability and cost trade-offs'},
    {kind:'DOCUMENTATION',title:'Microsoft Azure Architecture Center',url:'https://learn.microsoft.com/en-us/azure/architecture/',note:'Reference architectures and design patterns'},
    {kind:'DOCUMENTATION',title:'Google Cloud Architecture Framework',url:'https://cloud.google.com/architecture/framework',note:'System design guidance for cloud workloads'}
  ]},
  git: { focus: 'version control and collaboration', resource: [
    {kind:'BOOK',title:'Pro Git',url:'https://git-scm.com/book/en/v2',note:'Git internals, branching, remotes and workflows'},
    {kind:'DOCUMENTATION',title:'GitHub Docs',url:'https://docs.github.com/',note:'Pull requests, Actions, permissions and repository security'}
  ]},
  linux: { focus: 'Linux systems', resource: [
    {kind:'DOCUMENTATION',title:'Linux man-pages project',url:'https://man7.org/linux/man-pages/',note:'Authoritative command and system-call references'},
    {kind:'LEARNING',title:'Linux Journey',url:'https://linuxjourney.com/',note:'Guided lessons on shells, processes, networking and permissions'}
  ]},
  default: { focus: 'software engineering', resource: [
    {kind:'REFERENCE',title:'MDN Web Docs',url:'https://developer.mozilla.org/',note:'Technical explanations, guides and API references'},
    {kind:'REFERENCE',title:'Google Engineering Practices',url:'https://google.github.io/eng-practices/',note:'Code review and engineering workflow guidance'}
  ]}
};

type Pattern = { test: RegExp; overview: (t:string,n:string)=>string; why:(t:string,n:string)=>string; concepts:(t:string)=>string[]; practice:(t:string)=>string; exercise:(t:string)=>string; points:(t:string)=>string[] };
const patterns: Pattern[] = [
 {test:/software engineering|programming|development environment|developer workflow|computer science|foundations|how the web works|terminology|concepts and distributions/i,
  overview:(t,n)=>`Study ${t.toLowerCase()} as the working foundation for ${n}. Establish the mental models first: how source code becomes an executing program, how tools fit together, and how engineers turn requirements into verifiable behavior.`,
  why:(t,n)=>`Without these foundations, later ${n} decisions become cargo-culted commands. A clear model of the runtime, development workflow and constraints makes debugging faster and helps you choose the right abstraction instead of memorizing isolated steps.`,
  concepts:t=>['Translate a requirement into inputs, outputs, constraints and observable acceptance criteria.','Separate source code, runtime behavior, dependencies and environment configuration.','Use a repeatable edit → run → inspect → test feedback loop.','Explain the boundary between the application, operating system and external services.'],
  practice:t=>`Create a small, version-controlled ${t.toLowerCase()} lab. Record the environment, exact run command, expected output and one failure case so another engineer can reproduce the result.`,
  exercise:t=>`Build a minimal command-line or web program that accepts a defined input, validates it, produces a predictable output and includes a short README with setup and test instructions.`,
  points:t=>['Define the problem and the system boundary before selecting tools.','Set up an isolated, reproducible development environment.','Trace one complete execution from input through processing to output.','Add a test and document one limitation or failure mode.']},
 {test:/python|javascript|typescript|java|programming language|syntax|control flow|functions|collections|object-oriented|classes|types|type hints|generators|decorators|modules|packages|concurrency|async|rust|golang|go language|c programming|c\+\+|kotlin|swift|ruby|php|scala/i,
  overview:(t,n)=>`${t} is a language-level building block in ${n}. Learn the semantics behind its syntax: values and types, control flow, function boundaries, data structures, errors and the runtime model that determines how code executes.`,
  why:(t,n)=>`Language fluency affects correctness, maintainability and performance. Understanding evaluation, mutability, scope and error behavior helps you predict what code will do, design clear interfaces and diagnose bugs without relying on trial and error.`,
  concepts:t=>['Distinguish values, types, expressions and statements; know where coercion or inference occurs.','Use functions and modules to define explicit responsibilities and reusable interfaces.','Choose collections according to lookup, ordering, mutation and complexity requirements.','Handle invalid input and exceptional states deliberately; test boundary conditions.'],
  practice:t=>`Implement the same small data transformation in ${t.toLowerCase()} using a clear function, typed or documented inputs, validation and unit tests. Compare readability and edge-case behavior.`,
  exercise:t=>`Write a program that reads structured records, rejects malformed entries, groups valid records by a chosen field and prints a deterministic summary. Add tests for empty, duplicate and invalid input.`,
  points:t=>['Trace how values are created, passed and mutated.','Refactor repeated logic into functions with explicit contracts.','Use the language standard library before adding dependencies.','Test normal cases, boundary cases and invalid input.']},
 {test:/network|http|dns|tcp|ip address|protocol|internet|routing|vpc|load balanc|firewall|ssh|connectivity/i,
  overview:(t,n)=>`This module examines ${t.toLowerCase()} as a communication layer in ${n}. Follow a request across endpoints and network boundaries, identifying addressing, name resolution, transport, routing and the policies that permit or deny traffic.`,
  why:(t,n)=>`Distributed applications fail at boundaries as often as they fail in code. Knowing how ${t.toLowerCase()} works lets you distinguish name-resolution, routing, transport, TLS and application errors instead of treating every timeout as the same problem.`,
  concepts:t=>['Map source, destination, protocol and port for a real request.','Distinguish DNS resolution, IP routing, transport reliability and application semantics.','Understand trust boundaries, ingress/egress rules and least-privilege network access.','Use layered diagnostics: resolve names, inspect routes, test ports and examine protocol responses.'],
  practice:t=>`Trace a request from a client to a service. Capture the resolved address, connection target, response code and any network policy involved; explain where a deliberately introduced failure occurs.`,
  exercise:t=>`Deploy or run a local HTTP service, inspect its DNS or host resolution, test connectivity with curl, and document how the result changes when the port or access rule is incorrect.`,
  points:t=>['Draw the request path and label every network boundary.','Identify the protocol and port used at each hop.','Run layered diagnostics and preserve the exact error output.','Apply a narrow access rule and verify both allowed and denied traffic.']},
 {test:/database|sql|postgres|mysql|mongodb|redis|elasticsearch|data model|data modeling|query|index|storage|persistence|transactions/i,
  overview:(t,n)=>`Explore ${t.toLowerCase()} through the lifecycle of application data: how records are represented, validated, stored, queried, updated and recovered. Connect the logical data model to the database's physical behavior and consistency guarantees.`,
  why:(t,n)=>`Data design shapes correctness and system performance. Poor keys, missing constraints, unselective queries or unclear transaction boundaries create duplicate records, slow requests and difficult recovery as usage grows.`,
  concepts:t=>['Model entities, relationships, identifiers and invariants before writing queries.','Understand indexes as read accelerators with storage and write-maintenance costs.','Use transactions and constraints to protect multi-step updates from partial failure.','Inspect query plans and measure representative workloads rather than guessing.'],
  practice:t=>`Design a small schema for a real workflow. Add constraints, seed representative data, write its main read and write queries, then inspect how an index changes the query plan.`,
  exercise:t=>`Build a task or inventory dataset with related entities. Enforce uniqueness and referential integrity, implement a transaction that updates multiple records, and test rollback behavior.`,
  points:t=>['Write down entities, relationships and integrity rules.','Choose primary keys and indexes based on access patterns.','Use parameterized queries and explicit transaction boundaries.','Measure query plans with realistic data volumes.']},
 {test:/security|cyber|cryptograph|identity|authentication|authorization|rbac|vulnerab|threat|incident|penetration|owasp|privacy|compliance|secret|secure|red team/i,
  overview:(t,n)=>`Approach ${t.toLowerCase()} as a risk-management discipline within ${n}. Identify assets, trust boundaries, attacker capabilities and the controls that reduce the likelihood or impact of misuse.`,
  why:(t,n)=>`Security is a property of the whole system, not a final checklist. Threat-aware design helps prevent unauthorized access, data exposure and operational disruption while making residual risk explicit to the people responsible for the system.`,
  concepts:t=>['Identify assets, entry points, trust boundaries and realistic threat actors.','Apply least privilege, secure defaults and defense in depth.','Validate inputs and encode outputs at the correct trust boundary.','Collect useful audit evidence and define containment and recovery actions.'],
  practice:t=>`Create a threat model for a small application. List assets, entry points, abuse cases, existing controls and residual risks; prioritize fixes by impact and likelihood.`,
  exercise:t=>`Use a deliberately vulnerable local training application. Reproduce one documented weakness in the lab, capture the evidence, apply the recommended mitigation and add a regression test.`,
  points:t=>['Draw the data flow and mark trust boundaries.','Describe an abuse case and the control that prevents it.','Verify access decisions with positive and negative tests.','Document detection, response and recovery steps.']},
 {test:/test|quality assurance|debug|troubleshoot|observability|monitor|logging|metrics|tracing|evaluation|validation|error analysis/i,
  overview:(t,n)=>`Learn ${t.toLowerCase()} as a feedback and evidence system for ${n}. Define what correct behavior looks like, collect signals from execution, isolate deviations and use repeatable checks to prevent regressions.`,
  why:(t,n)=>`A system that appears to work in one demonstration may fail under different inputs, load or dependencies. ${t} makes quality observable and gives engineers evidence to decide whether a change is safe to release.`,
  concepts:t=>['Turn requirements into measurable assertions and representative test cases.','Separate unit, integration, end-to-end and operational checks by the failure each can detect.','Use logs for event context, metrics for trends and traces for cross-service causality.','Make failures reproducible with inputs, environment details and timestamps.'],
  practice:t=>`Add a small quality loop to an existing service: define a baseline, introduce a known failure, detect it with an appropriate signal and verify the fix with an automated check.`,
  exercise:t=>`Create a test matrix with normal, boundary and failure inputs. Add automated assertions and a dashboard or structured log query that exposes one important runtime condition.`,
  points:t=>['Define a measurable quality target.','Choose the cheapest test or signal that can detect the failure.','Reproduce and isolate one failure using evidence.','Add a regression check and review the result after the fix.']},
 {test:/cloud|aws|azure|google cloud|serverless|compute|region|availability zone|iam|object storage|block storage|shared responsibility/i,
  overview:(t,n)=>`Study ${t.toLowerCase()} as a cloud design decision in ${n}. Relate the service capability to workload requirements, responsibility boundaries, identity, network exposure, resilience and cost.`,
  why:(t,n)=>`Cloud services make infrastructure easier to provision but do not remove architecture responsibilities. Engineers still need to choose failure domains, protect identities and data, control spend and understand which layer owns patching and recovery.`,
  concepts:t=>['Map the workload requirement to a managed service and its operating model.','Understand identity permissions, network exposure and data protection before deployment.','Design for failure across zones, dependencies and recovery points.','Estimate cost from usage dimensions and set budgets or alerts before scaling.'],
  practice:t=>`Deploy a small workload in a sandbox account. Record the identity permissions, network path, availability assumptions, cost drivers and teardown steps.`,
  exercise:t=>`Create a minimal cloud architecture with one compute component, one data store and restricted access. Test a failure or restore scenario and document the expected recovery behavior.`,
  points:t=>['Choose a service based on workload and responsibility requirements.','Apply least-privilege identity and private-by-default networking.','Define backup, recovery and availability targets.','Estimate, monitor and clean up resource costs.']},
 {test:/docker|container|kubernetes|pod|deployment|replicaset|helm|ingress|gateway api|statefulset|configmap|volume|orchestration|autoscal/i,
  overview:(t,n)=>`Understand ${t.toLowerCase()} as part of the container lifecycle in ${n}. Connect the desired workload state to the controllers, scheduling, networking, configuration and storage mechanisms that make the runtime behavior possible.`,
  why:(t,n)=>`Container platforms coordinate many independently failing components. Knowing the control loop and resource boundaries helps you diagnose pending workloads, failed probes, unavailable services and unsafe rollouts without making blind changes.`,
  concepts:t=>['Separate an image artifact from a running container or scheduled workload.','Understand desired state, reconciliation and the controller responsible for each resource.','Trace service discovery and traffic routing from client to ready endpoint.','Set resource requests, limits, health probes and rollout safeguards intentionally.'],
  practice:t=>`Deploy a small stateless service and inspect its desired state, events, logs, readiness and network endpoint. Change one configuration value and observe the reconciliation process.`,
  exercise:t=>`Package a web service into a container, deploy multiple replicas, expose it through a service, add readiness and liveness probes, then perform and verify a rolling update.`,
  points:t=>['Inspect the manifest and identify the controller managing the workload.','Follow events and logs to diagnose a failed or pending resource.','Verify service routing reaches only ready endpoints.','Perform a rollout and demonstrate rollback.']},
 {test:/api|rest|graphql|http endpoint|backend|server-side|microservice|authentication flow|webhook/i,
  overview:(t,n)=>`Explore ${t.toLowerCase()} as a contract between software components. Define resource or operation boundaries, request and response schemas, validation, identity, error semantics and compatibility expectations.`,
  why:(t,n)=>`An API is a product interface used by clients you may not control. Stable contracts, predictable errors and explicit security rules reduce integration friction and let services evolve without silently breaking consumers.`,
  concepts:t=>['Design resource or operation names around domain behavior, not internal database tables.','Specify schemas, required fields, validation rules and stable error responses.','Apply authentication, authorization, rate limits and input-size limits at the boundary.','Version changes deliberately and test compatibility with representative clients.'],
  practice:t=>`Design an API contract for one workflow. Write example requests and responses, define validation and error cases, then implement a thin endpoint with automated contract tests.`,
  exercise:t=>`Build a CRUD API for a small domain with pagination, validation, authentication and consistent error responses. Publish an OpenAPI schema or equivalent client-facing contract.`,
  points:t=>['Define the consumer and the operation\'s domain meaning.','Write the request, response and error contract first.','Validate inputs and enforce access at the API boundary.','Test compatibility, pagination and failure responses.']},
 {test:/frontend|html|css|react|vue|angular|next\.js|responsive|accessibility|component|browser|dom|user interface|design system/i,
  overview:(t,n)=>`Study ${t.toLowerCase()} through the browser rendering and interaction model. Connect semantic structure, styling, component state, user input and network data to the experience a person actually uses.`,
  why:(t,n)=>`Frontend quality is more than visual appearance. Semantic markup, accessible interaction, predictable state and efficient rendering determine whether an interface is usable across devices, assistive technology and real network conditions.`,
  concepts:t=>['Separate content semantics, presentation and interaction responsibilities.','Model UI state explicitly and define loading, empty, success and error states.','Use semantic controls, keyboard navigation and accessible names.','Measure rendering and network performance on realistic devices and data.'],
  practice:t=>`Build one responsive interface state for ${t.toLowerCase()}. Test keyboard-only navigation, narrow viewport behavior, slow data loading and an error response.`,
  exercise:t=>`Create a searchable, filterable list with accessible form controls, loading and empty states, URL-safe state where appropriate, and component tests for key interactions.`,
  points:t=>['Start with semantic HTML and a clear component boundary.','Define state transitions and edge cases before styling.','Verify keyboard access, labels, focus and responsive layout.','Measure loading and interaction performance.']},
 {test:/data analysis|statistics|probability|linear algebra|calculus|feature engineering|preprocessing|exploratory|clustering|regression|classification|supervised|unsupervised|dimensionality|neural network|deep learning|computer vision|natural language|nlp|dataset|data engineer|etl|pipeline|warehouse|bi analyst|power bi/i,
  overview:(t,n)=>`Treat ${t.toLowerCase()} as a data reasoning task in ${n}. Establish what each observation represents, how it was collected, which transformations are valid and what evidence would support a conclusion or model decision.`,
  why:(t,n)=>`Data-driven systems inherit the assumptions and defects of their data. Leakage, sampling bias, missing values and poorly chosen metrics can produce convincing results that fail in production or mislead decision-makers.`,
  concepts:t=>['Inspect schema, units, missingness, duplicates and sampling before analysis.','Choose transformations and features using domain meaning and training-only statistics.','Separate training, validation and test data to prevent leakage.','Select metrics that reflect class balance, error cost and the actual decision.'],
  practice:t=>`Take a public dataset and write a short data audit. Plot distributions, investigate missing values and outliers, define a baseline and explain which metric best reflects the task.`,
  exercise:t=>`Build a reproducible analysis or model pipeline from raw data to evaluation. Keep preprocessing inside the pipeline, compare against a simple baseline and record errors by meaningful data segments.`,
  points:t=>['Document the data source, unit of analysis and known limitations.','Inspect distributions and data quality before transforming.','Establish a baseline and prevent leakage between data splits.','Explain model or analysis errors in terms of the real decision.']},
 {test:/prompt|context engineering|large language|llm|foundation model|embedding|semantic search|vector|retrieval|rag|agent|tool calling|orchestration|multimodal|fine.tun|inference|token|model api|generative ai|ai safety|guardrail/i,
  overview:(t,n)=>`Examine ${t.toLowerCase()} as a component of an AI application, not as an isolated model trick. Follow the flow from user intent and context through model inference, external tools or retrieval, validation and the final user-visible result.`,
  why:(t,n)=>`AI applications are probabilistic and sensitive to context, data and tool behavior. Production quality depends on grounding, bounded permissions, latency and cost controls, systematic evaluation and a clear fallback when the model is uncertain.`,
  concepts:t=>['Define the task, success criteria and failure conditions before choosing a model or framework.','Separate instructions, user input, retrieved evidence, tool outputs and application state.','Validate structured outputs and treat model-generated tool arguments as untrusted input.','Evaluate quality, groundedness, latency and cost on a representative test set.'],
  practice:t=>`Build a small, observable experiment for ${t.toLowerCase()}. Keep inputs and outputs, compare at least two approaches, inspect failure cases and record quality, latency and token or compute cost.`,
  exercise:t=>`Create a bounded AI workflow for a specific user task. Add input validation, a small evaluation set, traceable evidence or tool calls, and a safe response when required information is missing.`,
  points:t=>['Specify the task and measurable acceptance criteria.','Trace the complete data and control flow around the model.','Add validation, evidence checks and permission boundaries.','Evaluate representative successes and failures; measure cost and latency.']},
 {test:/git|github|version control|branch|merge|rebase|commit|pull request|code review|ci\/cd|continuous integration|release|deployment|build pipeline|github actions/i,
  overview:(t,n)=>`Learn ${t.toLowerCase()} as the change-management mechanism for ${n}. Track how a change moves from a local working tree through review, automated checks, integration and a versioned release.`,
  why:(t,n)=>`Reliable delivery depends on knowing exactly what changed, why it changed and whether it passed the team's checks. Good version-control and CI practices make collaboration auditable and recovery from mistakes much safer.`,
  concepts:t=>['Distinguish working-tree changes, staged snapshots, commits and remote references.','Use small, descriptive commits that communicate intent and support review.','Resolve conflicts by understanding both changes, not by blindly choosing a side.','Make automated checks reproducible and protect release branches with review and status rules.'],
  practice:t=>`Create a feature branch, make two focused commits, open a pull request, run an automated check and practice reverting a safe test change.`,
  exercise:t=>`Set up a repository workflow that runs formatting, tests and a build on every pull request. Add a documented release tag and demonstrate how to identify and revert a faulty commit.`,
  points:t=>['Inspect repository state before changing files.','Create focused commits and explain their intent.','Review diffs and resolve a deliberate merge conflict.','Automate checks and document the release or rollback path.']},
 {test:/linux|shell|bash|filesystem|file system|permission|process|signal|service|systemd|package management|cron|scheduler|storage|mount|kernel|operating system|terminal/i,
  overview:(t,n)=>`Study ${t.toLowerCase()} through the Linux process, filesystem and service model. Learn which kernel or user-space component owns the behavior, which permissions apply and how to inspect the system without guessing.`,
  why:(t,n)=>`Linux systems underpin developer workstations, servers and cloud infrastructure. Operational confidence comes from understanding process ownership, file permissions, service lifecycle, logs and resource pressure—not simply knowing command names.`,
  concepts:t=>['Navigate the filesystem and understand absolute paths, ownership and permission bits.','Inspect process IDs, signals, resource use and parent-child relationships.','Manage services and scheduled work through the system\'s service manager.','Use logs and standard command-line tools to form and verify a diagnosis.'],
  practice:t=>`Use a disposable Linux environment to inspect a running service, identify its process and logs, change a safe configuration and verify the result after restart.`,
  exercise:t=>`Write a shell script that checks disk and service health, exits with meaningful status codes, logs a timestamped result and can be run safely more than once.`,
  points:t=>['Inspect the relevant file, process or service before changing it.','Use least privilege and understand ownership and permissions.','Read logs and command exit codes to diagnose behavior.','Automate a repeatable task with safe error handling.']},
 {test:/architecture|system design|scalability|reliability|performance|caching|queue|message|distributed|microservice|design pattern|software design/i,
  overview:(t,n)=>`Approach ${t.toLowerCase()} as a set of explicit system decisions. Start from workload and quality attributes, identify components and data flows, then compare alternatives against consistency, latency, availability, complexity and operational cost.`,
  why:(t,n)=>`Architecture choices create long-lived constraints. Making trade-offs explicit helps teams avoid premature complexity, identify bottlenecks and evolve a system in response to measured requirements rather than fashionable patterns.`,
  concepts:t=>['Translate product needs into measurable quality attributes and workload assumptions.','Draw component, sequence and data-flow views with clear ownership boundaries.','Compare alternatives using failure modes, consistency, latency and operational burden.','Plan observability, capacity, migration and recovery as part of the design.'],
  practice:t=>`Write a one-page design note for a service. Include requirements, a component diagram, key decisions, two rejected alternatives, failure scenarios and the metrics that would validate the design.`,
  exercise:t=>`Design a service for a stated traffic and availability target. Estimate request volume and storage, identify the likely bottleneck, propose a scaling strategy and describe behavior when a dependency fails.`,
  points:t=>['State functional requirements and quality targets.','Draw the request and data path with ownership boundaries.','Compare at least two designs and document trade-offs.','Identify bottlenecks, failure modes and operational signals.']},
 {test:/product manager|product design|ux|user research|technical writing|developer relations|engineering manager|seo|game developer|android|ios|blockchain/i,
  overview:(t,n)=>`Connect ${t.toLowerCase()} to the users, constraints and delivery outcomes of ${n}. Define the audience and problem, select a method appropriate to the decision, and make the resulting work testable with evidence rather than assumptions.`,
  why:(t,n)=>`Engineering outcomes depend on more than implementation. Clear user needs, communication, prioritization and feedback loops prevent teams from optimizing a feature that does not solve the underlying problem.`,
  concepts:t=>['Identify the target user, context and problem evidence.','Translate needs into observable outcomes and explicit constraints.','Choose a lightweight method to test assumptions before committing to a large build.','Communicate decisions, trade-offs and results to the people affected.'],
  practice:t=>`Choose a real product or workflow. Interview or observe representative users where possible, map the current journey, identify one high-friction step and propose a measurable improvement.`,
  exercise:t=>`Produce a concise case study containing the problem statement, evidence, options considered, prototype or implementation, validation method and next iteration.`,
  points:t=>['Separate observed user evidence from assumptions.','Define the outcome and how it will be measured.','Test the riskiest assumption with a small experiment.','Document the decision and what the evidence changed.']}
];

function selectPattern(topic:string):Pattern {
  return patterns.find(pattern=>pattern.test.test(topic)) ?? patterns[0];
}
function profileFor(tech:Tech) {
  const id=tech.id.toLowerCase();
  if(id==='ai'||id.includes('artificial-intelligence')||id.includes('ai-')||id.includes('agent')||id.includes('prompt'))return profiles.ai;
  if(id==='ml'||id.includes('machine-learning')||id.includes('data')||id.includes('scientist'))return profiles.ml;
  if(id==='kubernetes'||id.includes('devops')||id.includes('docker'))return profiles.kubernetes;
  if(id==='cloud'||id.includes('cloud')||id==='aws'||id.includes('terraform'))return profiles.cloud;
  if(id==='git'||id.includes('github'))return profiles.git;
  if(id==='linux'||id.includes('bash')||id.includes('shell'))return profiles.linux;
  return profiles.default;
}
export function getTopicLearningContent(tech:Tech,topic:string):TopicLearningContent {
  const pattern=selectPattern(topic);
  const profile=profileFor(tech);
  return {
    overview:pattern.overview(topic,tech.name),
    whyItMatters:pattern.why(topic,tech.name),
    concepts:pattern.concepts(topic),
    practice:pattern.practice(topic),
    exercise:pattern.exercise(topic),
    learningPoints:pattern.points(topic),
    resources:profile.resource
  };
}
