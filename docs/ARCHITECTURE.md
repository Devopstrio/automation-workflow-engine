# Automation Workflow Engine Architecture

The **Automation Workflow Engine** is a high-performance DAG (Directed Acyclic Graph) workflow orchestrator written in **TypeScript / Node.js**.

![Automation Workflow Engine Architecture](https://raw.githubusercontent.com/Devopstrio/automation-workflow-engine/main/docs/images/architecture_diagram.jpg)

## Component Sequence Diagram

```mermaid
flowchart TD
    Client[DevOps App / Automation Trigger] -->|1. Submit Workflow Definition| Engine[Automation Workflow Engine]
    Engine -->|2. Dispatch Action Step| StepExec[Step Executor Module]
    StepExec --> IsStepValid{Is Step Execution Successful?}
    IsStepValid -- Step Failed --> Fail[Halt Workflow & Return Error]
    IsStepValid -- Step Completed --> NextStep[Process Next Dependency Step]
    NextStep -->|3. All Steps Complete| Summary[Return Workflow Execution Summary]
```

## Core Engine Modules

1. **Workflow Engine (`src/engine/workflow_engine.ts`)**
   - Coordinates step-by-step DAG execution and tracks overall workflow completion state.

2. **Step Executor (`src/engine/step_executor.ts`)**
   - Executes individual action steps and processes action payload results.

3. **Type Definitions (`src/types/workflow.ts`)**
   - Strict TypeScript interfaces for `WorkflowDefinition`, `WorkflowStep`, and `WorkflowExecutionSummary`.
