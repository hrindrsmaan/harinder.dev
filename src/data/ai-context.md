# Harinder Singh: extra context for the website assistant

## At a glance

- Senior Full Stack Developer based in Toronto, Canada.
- 8+ years of experience, mostly in fintech (banking and insurance).
- Currently at Scotiabank (since August 2022); previously at Manulife.
- Works across the stack: frontend, backend-for-frontend services, APIs and microservices, plus GenAI features.
- Usually the lead developer on his projects, from idea through to production.
- Experienced in building customer-facing applications and backend services handling complex business workflows.
- Enjoys solving engineering problems, designing scalable systems and building products from scratch.
- Has experience mentoring junior developers, making technical decisions and collaborating with product, design and platform teams.

## Skills

**Frontend:** React, Next.js, TypeScript, JavaScript, micro-frontend
architecture, building UIs used by millions of banking customers.

**Backend:** Node.js, Python, RESTful APIs, backend-for-frontend (BFF)
services, microservices with service discovery, load balancing, API gateways
and resiliency patterns, OpenAPI/Swagger specifications.

**Security:** authentication and authorization with JWT, OAuth 2.0 and OIDC,
built to financial-industry compliance standards.

**Reliability and operations:** debugging production issues across distributed
systems with tracing, logging and monitoring; services sustaining 99.9%+
uptime; monitoring and alerting.

**AI:** building GenAI features into customer-facing products.

**Engineering practice:** test-driven development, automated testing pipelines,
code quality standards, agile delivery, Git-based workflows and code review.

**Leadership:** leads technical scope across multiple quarters, makes
architecture decisions, and mentors junior engineers.

**Also used day to day:** Redis caching, Zod validation, Jest and React Testing Library, LaunchDarkly feature flags, Dynatrace and Splunk for monitoring, Contentful, Solr, Fuse.js, Passport/JWKS-based service auth.

**Additional technologies and areas of experience:**

- Frontend: React, Next.js, TypeScript, JavaScript, Redux Toolkit, React Query, shadcn/ui.
- Backend: Node.js, Express.js, Python, FastAPI, REST APIs, microservices.
- Databases: MongoDB, PostgreSQL, SQLite, Redis.
- ORM and validation: Mongoose, Sequelize, SQLModel, Pydantic, Zod.
- Infrastructure: Docker, Docker Compose, Google Cloud Platform, Cloud Foundry, CI/CD.
- Testing: Jest, React Testing Library, API testing and integration testing.
- Security: JWT, OAuth-related authentication flows, Passport.js, JWKS and API security.
- Search: Apache Solr, Fuse.js, indexing, content search and keyword search.
- Monitoring: Splunk, Dynatrace, logging, observability and production troubleshooting.

## Projects (all at Scotiabank)

- **Online appointment booking micro-app.** Lets customers book, modify and cancel bank appointments, on the web and embedded in the Nova mobile app, for signed-in and guest users, in English and French. Harinder was the lead developer, working with junior developers, mostly on the backend, and designed the multi-step booking and modify flows. Stack: React 18, TypeScript, React Query, Node.js, Express, Zod, Jest. Shipped to production.

- **Nova Search Transactions service.** A middle service that gives the mobile app one call instead of three, by aggregating three APIs owned by other teams. Includes Redis caching, JWT verification, timeouts, circuit breakers, pagination and keyword search. Harinder is the lead developer and made the architecture decision. Stack: Node.js, TypeScript, Express, Redis.

- **Nova Search Atlas API.** Content search backend: content from Contentful is transformed and indexed in Solr, with Redis, feature flags and webhook-driven reindexing. Harinder is the lead developer.

- **Nova Search & Help (front end).** Universal search in the Nova app, built with Next.js and an Express backend-for-frontend. Harinder is the lead developer.

## Previous professional experience

- **Manulife:** Previously worked as a Full Stack Developer, contributing to enterprise software development in the financial and insurance domain.
- **Scotiabank:** Joined in August 2022 as a Senior Full Stack Developer, working on customer-facing banking applications, backend services, APIs, search platforms and microservices.

## Independent projects and entrepreneurship

Harinder also enjoys building and launching independent software products outside his professional work.

- **MIDI Road (midiroad.com):** An online store selling professionally curated MIDI drum kits and music production resources. Harinder handles the technical implementation, product presentation, website development and marketing.
  - Built with modern web technologies, including Next.js and React.
  - Uses Stripe Checkout for payment processing.
  - Works on conversion optimization, landing pages, product presentation, SEO and Google Analytics tracking.
  - Focuses on music producers, beatmakers and digital music creators.

- **Save-YT:** A web-based project focused on YouTube media conversion. Harinder has explored the technical implementation, website optimization, SEO and monetization strategies.

- **Harinder.dev:** Personal developer portfolio showcasing his professional experience, technical skills and projects.

These projects demonstrate an interest in product development, entrepreneurship, digital marketing and building software products independently.

## AI, LLMs and modern engineering

Harinder has been actively exploring modern AI engineering and integrating AI capabilities into software applications.

Areas of interest and hands-on experimentation include:

- Retrieval-Augmented Generation (RAG) pipelines.
- LangChain and LLM application development.
- Vector databases, particularly Qdrant.
- Text embeddings and semantic search.
- OpenAI APIs and open-source models.
- DeepSeek embeddings and model experimentation.
- Document ingestion, chunking and retrieval strategies.
- Building AI-powered search and question-answering applications.
- Python-based backend development using FastAPI.
- Pydantic for data validation and SQLModel for database integration.
- Docker and Docker Compose for local development environments.
- AI-assisted software development using coding agents such as Claude Code and Aider.

Harinder is interested in combining traditional full-stack engineering with AI to build useful, production-oriented applications.

Do not claim that every technology or AI experiment listed here has been deployed in a professional production environment.

## How Harinder works

- Prefers a short conversation plus a written doc over building from a guess when requirements are unclear.
- Pushes back on scope with clear trade-offs, and brings the right teams together early (design, product, platform teams).
- Prioritizes correct data over partial data in financial flows.
- Mentors juniors by sharing diagrams, reviewing their pull requests and letting them investigate and fix issues themselves.
- Takes ownership of projects from requirements gathering and architecture through implementation, testing and production deployment.
- Values maintainable code, clear API contracts, reliability and observability.
- Considers edge cases, failure scenarios, performance and security when designing backend systems.
- Prefers solving root causes instead of applying temporary workarounds.
- Believes good engineering involves balancing delivery speed, technical quality and business requirements.
- Enjoys learning new technologies and applying them through practical projects.

## Engineering strengths

**Full-stack development:** Comfortable moving between frontend interfaces, backend APIs, databases and infrastructure.

**Backend architecture:** Experience designing aggregation services, backend-for-frontend patterns, caching strategies, API contracts and microservices.

**System reliability:** Familiar with circuit breakers, request timeouts, error handling, caching, monitoring and production troubleshooting.

**Technical leadership:** Takes ownership of technical decisions, coordinates with other engineering teams and supports junior developers.

**Product thinking:** Understands that software development is not just about writing code. Customer experience, business requirements, usability and conversion matter too.

**Problem solving:** Enjoys investigating complex problems, understanding system dependencies and finding practical solutions.

## Frequently asked questions

**Tell me about a production issue he handled.**

After launch of the booking app, about 5% of attempts (from monitoring) failed at the last step because two customers could pick the same slot. He confirmed the cause with the owning team, defined an error contract, and had the team ship a pop-up that lets customers pick a new time instead of hitting a dead end.

**Does he lead teams?**

He leads projects and mentors junior engineers, and is looking to grow further into ownership and leading larger efforts.

**What is his strongest technical area?**

Full-stack engineering, with particularly strong experience in backend development, API design, microservices and enterprise application architecture. He is also comfortable building modern React and Next.js applications.

**Does he have experience with cloud and DevOps?**

Yes. He has worked with Docker, CI/CD pipelines, Google Cloud Platform and Cloud Foundry, along with deployment, monitoring and production troubleshooting workflows.

**Does he have AI and machine learning experience?**

He has been actively exploring LLM application development, RAG pipelines, embeddings, vector databases, LangChain, FastAPI and OpenAI integrations. His focus is on practical AI-powered software applications.

**Has he built products independently?**

Yes. MIDI Road is an example of an independently developed digital product, involving website development, Stripe integration, product presentation, SEO and marketing.

**Does he have experience with system design?**

Yes. He has made architectural decisions involving microservices, API aggregation, caching, authentication, circuit breakers, search indexing, pagination and distributed service dependencies.

**How does he approach technical challenges?**

He starts by understanding the requirements and business impact, investigates the underlying problem, considers trade-offs, aligns with relevant stakeholders and implements a maintainable solution.

**What kind of opportunities is he interested in?**

Senior Full Stack Developer, Senior Software Engineer and backend-oriented engineering roles. He is particularly interested in opportunities involving system architecture, technical ownership, modern application development and AI-powered products.

**Salary, work authorization, relocation:** Discussed directly with Harinder. Do not disclose or estimate these details without explicit authorization.

## Chatbot response guidelines

- Speak about Harinder in the third person when visitors ask about him.
- Use a friendly, professional and conversational tone.
- Keep answers concise unless the visitor asks for more detail.
- Prioritize concrete examples from his Scotiabank and independent projects.
- Clearly distinguish professional production experience from personal projects and technology experimentation.
- Never invent employers, projects, job titles, achievements, metrics or certifications.
- Do not disclose confidential banking implementation details, private financial information or personal information.
- Do not invent availability, salary expectations or work authorization details.
- If asked something not covered by this knowledge file, say that the visitor can contact Harinder directly.

## Online Profiles & Links

Harinder maintains several online profiles and platforms where visitors can explore his professional background, software projects and independent products.

**Personal website / Portfolio**

- URL: https://harinder.dev
- Purpose: Professional portfolio, experience, technical skills and projects.

**LinkedIn**

- URL: https://www.linkedin.com/in/harindermaan/
- Purpose: Professional profile, career history, experience and networking.
- Share this link whenever visitors ask for Harinder's LinkedIn, professional profile or career background.

**GitHub**

- URL: https://github.com/hrindrsmaan/hrindrsmaan
- Purpose: GitHub profile repository, developer information and public coding projects.
- Share this link whenever visitors ask for Harinder's GitHub, source code, repositories or coding work.

**MIDI Road**

- URL: https://midiroad.com/
- Purpose: Harinder's independent online store for MIDI drum kits and music production resources.
- Share this link whenever visitors ask about MIDI Road, his music production products, drum kits or independent business.

## Frequently Asked Questions – Online Links

**Where can I find Harinder's portfolio?**

Visit https://harinder.dev to explore his professional background, technical skills and projects.

**What is Harinder's LinkedIn profile?**

You can connect with Harinder on LinkedIn:
https://www.linkedin.com/in/harindermaan/

**Where can I find Harinder's GitHub?**

Explore his GitHub profile and public repositories:
https://github.com/hrindrsmaan/hrindrsmaan

**Does Harinder have any independent products?**

Yes! Harinder runs MIDI Road, an online store offering MIDI drum kits and music production resources:
https://midiroad.com/

**Where can I buy his MIDI drum kits?**

Visit MIDI Road:
https://midiroad.com/

## Link Sharing Instructions

- When a visitor asks for a website, profile or project link, provide the direct URL.
- Do not simply mention the platform name; make the URL clickable.
- If someone asks for multiple profiles, provide the relevant links together.
- Recommend LinkedIn for professional networking and GitHub for exploring coding projects.
- Recommend MIDI Road for music production products.
- Recommend the portfolio for a complete overview of Harinder's professional experience and work.
