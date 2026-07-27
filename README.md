<div align="center">

<img src="https://raw.githubusercontent.com/Devopstrio/.github/main/assets/Browser_logo.png" height="90" alt="Devopstrio Logo" />

# automation-workflow-engine

### High-Performance TypeScript DAG Automation Workflow Orchestrator

[![Build Status](https://img.shields.io/badge/Build-Passing-brightgreen?style=flat-square)](https://devopstrio.co.uk)
[![Node Version](https://img.shields.io/badge/Node.js-v20%2B-339933?style=flat-square)](https://nodejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3%2B-3178C6?style=flat-square)](https://typescriptlang.org)

</div>

---

## ⚡ Technical Overview & Engine Scope

The **Automation Workflow Engine** is an enterprise-grade DAG (Directed Acyclic Graph) workflow orchestrator written in **TypeScript / Node.js**.

It provides asynchronous step execution, dependency tracking, and failure handling for cloud automation tasks, infrastructure provisioning pipelines, and multi-step microservice orchestrations.

![Automation Workflow Engine Architecture](https://raw.githubusercontent.com/Devopstrio/automation-workflow-engine/main/docs/images/architecture_diagram.jpg)

---

## 🔄 Workflow Execution Flow

```mermaid
flowchart TD
    Client[DevOps App / Automation Trigger] -->|1. Submit Workflow Definition| Engine[Automation Workflow Engine]
    Engine -->|2. Dispatch Action Step| StepExec[Step Executor Module]
    StepExec --> IsStepValid{Is Step Execution Successful?}
    IsStepValid -- Step Failed --> Fail[Halt Workflow & Return Error]
    IsStepValid -- Step Completed --> NextStep[Process Next Dependency Step]
    NextStep -->|3. All Steps Complete| Summary[Return Workflow Execution Summary]
```

---

## 📂 Repository Directory Layout

```
automation-workflow-engine/
├── .github/
│   └── workflows/
│       └── workflow-engine-ci.yml # TypeScript & Vitest CI pipeline
├── docs/
│   ├── ARCHITECTURE.md            # Architectural specification document
│   ├── deployment-guide.md        # Integration & API usage guide
│   └── images/
│       └── architecture_diagram.jpg # Visual blueprint diagram
├── src/
│   ├── types/
│   │   └── workflow.ts            # Type definitions for workflows & steps
│   ├── engine/
│   │   ├── step_executor.ts       # Step execution engine
│   │   └── workflow_engine.ts     # DAG orchestrator engine
│   └── index.ts                   # Package entrypoint
├── tests/
│   ├── step_executor.test.ts      # Unit tests for step execution
│   └── workflow_engine.test.ts    # Integration tests for workflow DAG
├── package.json                   # Node.js dependencies & scripts
├── tsconfig.json                  # TypeScript configuration
├── vitest.config.ts               # Vitest runner configuration
├── .gitignore                     # Git ignore file
└── README.md                      # Engine documentation
```

---

## 🚀 Quick Start Guide

### 1. Installation

```bash
# Clone repository
git clone https://github.com/Devopstrio/automation-workflow-engine.git
cd automation-workflow-engine

# Install dependencies
npm install
```

### 2. Run Automation Workflow via TypeScript API

```typescript
import { AutomationWorkflowEngine } from 'automation-workflow-engine';

const engine = new AutomationWorkflowEngine();

const summary = await engine.runWorkflow({
  id: 'wf-prod-deploy',
  name: 'Production Cloud Deployment',
  steps: [
    { id: 'step-1', name: 'Create VPC', action: 'aws.vpc.create' },
    { id: 'step-2', name: 'Provision Subnets', action: 'aws.subnet.create' },
  ],
});

console.log('Execution Status:', summary.status);
```

### 3. Build & Test Suite

```bash
# Build TypeScript output
npm run build

# Run Vitest suite
npm test
```

<div align="center">

<sub>&copy; 2026 Devopstrio &mdash; Engineering Uninterrupted Global Workforce Productivity.</sub>

</div>
