
<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0D1117,50:164E63,100:0891B2&height=220&section=header&text=AI%20Observability%20Investigator&fontSize=32&fontColor=FFFFFF&animation=fadeIn&fontAlignY=38&desc=From%20telemetry%20to%20actionable%20insights&descAlignY=58&descSize=16" width="100%" alt="AI Observability Investigator Banner"/>

![Version](https://img.shields.io/badge/Version-0.1.0-0891B2?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-In%20Development-EAB308?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)
![Applied AI](https://img.shields.io/badge/Applied%20AI-Engineering-8B5CF6?style=for-the-badge)

**AI-assisted troubleshooting powered by Observability and Model Context Protocol.**

[Overview](#-overview) •
[Architecture](#-system-architecture) •
[Tech Stack](#-tech-stack) •
[Getting Started](#-getting-started) •
[Roadmap](#-development-roadmap)

</div>

---

## 🔍 Overview

**AI Observability Investigator** is an educational project developed as part of my postgraduate studies in Applied AI Engineering.

The project explores how Artificial Intelligence, Observability, and Model Context Protocol (MCP) can work together to investigate application failures and identify potential root causes.

The proposed solution combines application telemetry with an AI Agent capable of analyzing metrics, logs, and traces to generate evidence-based diagnostic reports.

> From detecting symptoms to investigating root causes.

---

## 🎯 Problem Statement

Intermittent application failures can be difficult to reproduce and diagnose.

Traditional troubleshooting often requires developers to manually investigate multiple data sources, analyze application behavior, and correlate technical evidence.

This process can be time-consuming, especially in production environments where failures may not be easily reproduced.

### Proposed Solution

An AI-assisted investigation workflow designed to:

- Analyze application telemetry.
- Correlate metrics, logs, and traces.
- Identify performance bottlenecks.
- Investigate intermittent HTTP 500 errors.
- Suggest potential root causes.
- Generate evidence-based diagnostic reports.
- Support developers during troubleshooting.

---

## 🏗️ System Architecture

The following diagram represents the **planned architecture** of the project.

```mermaid
flowchart TD
    U[Client] --> API[REST API - Express.js]
    API --> DB[(MySQL Database)]

    API --> OT[OpenTelemetry Instrumentation]

    OT --> COL[OpenTelemetry Collector]
    COL --> P[Prometheus - Metrics]
    COL --> L[Loki - Logs]
    COL --> T[Tempo - Traces]

    P --> G[Grafana]
    L --> G
    T --> G

    DEV[Developer] --> AI[AI Agent]
    AI <-->|MCP| MCP[Grafana MCP Server]
    MCP <-->|Queries| G

    AI --> R[Diagnostic Report]

    classDef app fill:#164E63,stroke:#22D3EE,color:#FFFFFF
    classDef data fill:#7C2D12,stroke:#FB923C,color:#FFFFFF
    classDef ai fill:#4C1D95,stroke:#A78BFA,color:#FFFFFF
    classDef obs fill:#14532D,stroke:#4ADE80,color:#FFFFFF

    class U,API app
    class DB data
    class OT,COL,P,L,T,G obs
    class DEV,AI,MCP,R ai
```

The application generates telemetry independently of the AI Agent. The agent accesses observability data through Grafana MCP Server without requiring direct access to the application source code.

---

## 📊 The Three Pillars of Observability

<div align="center">

| 📈 Metrics | 📋 Logs | 🔗 Traces |
|:---:|:---:|:---:|
| **Prometheus** | **Loki** | **Grafana Tempo** |
| Quantitative measurements | Application events | Request execution flow |
| Error rates | Error messages | Request latency |
| Resource usage | Application behavior | Performance bottlenecks |
| What is happening? | What happened? | Where did it happen? |

</div>

These three complementary signals will provide the evidence required for AI-assisted troubleshooting.

---

## 🧠 AI Investigation Workflow

```mermaid
flowchart TD
    A[Application Failure] --> B[Developer Investigation Request]
    B --> C[AI Agent]

    C --> D[Query Metrics]
    C --> E[Query Logs]
    C --> F[Query Traces]

    D --> G[Evidence Correlation]
    E --> G
    F --> G

    G --> H[Potential Root Causes]
    H --> I[Diagnostic Report]
    I --> J[Developer Validation]

    classDef investigation fill:#164E63,stroke:#22D3EE,color:#FFFFFF
    classDef analysis fill:#4C1D95,stroke:#A78BFA,color:#FFFFFF
    classDef result fill:#14532D,stroke:#4ADE80,color:#FFFFFF

    class A,B,C investigation
    class D,E,F,G,H analysis
    class I,J result
```

The AI Agent is intended to assist developers, not replace human validation.

Diagnostic hypotheses must be supported by observable evidence.

---

## 🛠️ Tech Stack

### Current Technologies

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![npm](https://img.shields.io/badge/npm-CB3837?style=for-the-badge&logo=npm&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)

### Planned Backend and Database

![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)

### Planned Infrastructure

![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Docker Compose](https://img.shields.io/badge/Docker%20Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)

### Planned Observability Stack

![OpenTelemetry](https://img.shields.io/badge/OpenTelemetry-425CC7?style=for-the-badge&logo=opentelemetry&logoColor=white)
![Prometheus](https://img.shields.io/badge/Prometheus-E6522C?style=for-the-badge&logo=prometheus&logoColor=white)
![Grafana](https://img.shields.io/badge/Grafana-F46800?style=for-the-badge&logo=grafana&logoColor=white)
![Loki](https://img.shields.io/badge/Grafana%20Loki-F5A800?style=for-the-badge&logo=grafana&logoColor=white)
![Tempo](https://img.shields.io/badge/Grafana%20Tempo-8B5CF6?style=for-the-badge&logo=grafana&logoColor=white)

### Planned AI Integration

![AI Agent](https://img.shields.io/badge/AI%20Agent-8B5CF6?style=for-the-badge)
![MCP](https://img.shields.io/badge/Model%20Context%20Protocol-181717?style=for-the-badge)
![Grafana MCP](https://img.shields.io/badge/Grafana%20MCP%20Server-F46800?style=for-the-badge&logo=grafana&logoColor=white)

---

## 🧪 Planned Investigation Scenarios

| Scenario | Investigation Goal |
|---|---|
| Intermittent HTTP 500 | Identify potential application failures |
| Database Connection Timeout | Investigate connection acquisition delays |
| Connection Leak | Detect connections that are not properly released |
| High Response Latency | Identify performance bottlenecks |
| Connection Pool Exhaustion | Investigate database connection saturation |

These scenarios will be reproduced in a controlled development environment.

---

## 📂 Project Structure

Current project structure:

```text
ai-observability-investigator/
│
├── src/
│   └── index.js
│
├── .gitignore
├── package.json
└── README.md
```

The folder structure will evolve as new components are implemented, following Separation of Concerns and incremental development principles.

---

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- Git (for cloning the repository)

Development environment: Node.js 22.x.

### Clone the repository

Once the repository is published:

```bash
git clone https://github.com/RaphaDorta/ai-observability-investigator.git
```

### Navigate to the project

```bash
cd ai-observability-investigator
```

### Run the application

```bash
npm start
```

### Expected Output

```text
AI Observability Investigator
Version: 0.1.0
Application initialized successfully.
```

No external dependencies are required at this stage.

---

## 🗺️ Development Roadmap

![Progress](https://img.shields.io/badge/Overall%20Progress-25%25-0891B2?style=for-the-badge)

| Phase | Description | Status |
|:---:|---|:---:|
| 01 | Knowledge Assessment | ✅ Completed |
| 02 | Problem Definition and Requirements | ✅ Completed |
| 03 | System Architecture | ✅ Completed |
| 04 | Environment Setup | 🟡 In Progress |
| 05 | REST API Development | ⏳ Planned |
| 06 | Database and Controlled Failures | ⏳ Planned |
| 07 | Docker and Docker Compose | ⏳ Planned |
| 08 | OpenTelemetry Instrumentation | ⏳ Planned |
| 09 | Grafana and Observability | ⏳ Planned |
| 10 | Grafana MCP and AI Agent | ⏳ Planned |
| 11 | Automated Testing and Validation | ⏳ Planned |
| 12 | Documentation and Publication | ⏳ Planned |

### Current Milestone

- [x] Initialize Git repository
- [x] Initialize Node.js project
- [x] Configure package.json
- [x] Configure .gitignore
- [x] Create initial folder structure
- [x] Validate Node.js execution
- [x] Configure npm scripts
- [x] Create project documentation
- [ ] Add MIT License
- [ ] Create initial commit
- [ ] Publish repository

---

## 🔐 Security Principles

The project will follow security-conscious development practices:

- Protection of API keys and database credentials.
- Environment variables for sensitive configuration.
- Prevention of sensitive data exposure in logs.
- Read-only access for AI-assisted investigations.
- Separation between diagnostic tools and application execution.
- Human validation of AI-generated hypotheses.

---

## 🎓 Engineering Competencies

This project is designed to develop and demonstrate practical competencies in:

| Software Engineering | Applied AI Engineering |
|---|---|
| REST API Development | AI Agent Integration |
| Backend Architecture | Model Context Protocol |
| Database Management | AI-assisted Troubleshooting |
| Automated Testing | Evidence-based Reasoning |
| Containerization | Root Cause Analysis |
| Observability | Human-in-the-loop Validation |
| Version Control | Responsible AI Integration |

---

## 📚 Learning Objectives

- Understand the fundamentals of application observability.
- Instrument applications using OpenTelemetry.
- Investigate failures through metrics, logs, and traces.
- Integrate AI Agents with external tools using MCP.
- Distinguish observed evidence from diagnostic hypotheses.
- Apply software engineering principles to AI-powered systems.

---

## 👨‍💻 Author

<div align="center">

### Raphael Siqueira Dorta

**Full Stack Developer | Applied AI Engineering Student**

Passionate about software engineering, artificial intelligence,
backend architecture, and building reliable AI-powered systems.

[![GitHub](https://img.shields.io/badge/GitHub-RaphaDorta-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/RaphaDorta)

</div>

---

## 📄 License

This project is licensed under the MIT License.
See the [LICENSE](LICENSE) file for details.

---

<div align="center">

**Built with curiosity, engineering discipline, and a passion for Applied AI.**

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0D1117,50:164E63,100:0891B2&height=100&section=footer" width="100%" alt="Footer"/>

</div>
