import { WorkflowDefinition, WorkflowExecutionSummary, StepExecutionResult } from '../types/workflow.js';
import { StepExecutor } from './step_executor.js';

export class AutomationWorkflowEngine {
  private executor: StepExecutor;

  constructor() {
    this.executor = new StepExecutor();
  }

  async runWorkflow(definition: WorkflowDefinition): Promise<WorkflowExecutionSummary> {
    if (!definition || !definition.steps || definition.steps.length === 0) {
      return {
        workflowId: definition?.id || 'unknown',
        status: 'FAILED',
        completedSteps: 0,
        totalSteps: 0,
        results: [],
      };
    }

    const results: StepExecutionResult[] = [];
    let hasFailure = false;

    for (const step of definition.steps) {
      const res = await this.executor.executeStep(step);
      results.push(res);

      if (res.status === 'FAILED') {
        hasFailure = true;
        break;
      }
    }

    return {
      workflowId: definition.id,
      status: hasFailure ? 'FAILED' : 'SUCCESS',
      completedSteps: results.filter(r => r.status === 'COMPLETED').length,
      totalSteps: definition.steps.length,
      results,
    };
  }
}
