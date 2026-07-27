# Developer & Integration Guide: Automation Workflow Engine

This guide outlines installation, TypeScript API usage, compilation, and testing.

## 1. Installation

```bash
git clone https://github.com/Devopstrio/automation-workflow-engine.git
cd automation-workflow-engine

# Install dependencies
npm install
```

## 2. TypeScript API Usage Example

```typescript
import { AutomationWorkflowEngine } from 'automation-workflow-engine';

const engine = new AutomationWorkflowEngine();

async function run() {
  const summary = await engine.runWorkflow({
    id: 'wf-cloud-setup',
    name: 'Deploy Production Cloud Infrastructure',
    steps: [
      { id: 'step-1', name: 'Create Network', action: 'aws.vpc.create' },
      { id: 'step-2', name: 'Provision Subnets', action: 'aws.subnet.create' },
    ],
  });

  console.log('Execution Summary:', summary);
}

run();
```

## 3. Building & Running Vitest Suite

```bash
# Build TypeScript
npm run build

# Run unit tests
npm test
```
