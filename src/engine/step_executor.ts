import { WorkflowStep, StepExecutionResult } from '../types/workflow.js';

export class StepExecutor {
  async executeStep(step: WorkflowStep): Promise<StepExecutionResult> {
    if (!step.id || !step.action) {
      return {
        stepId: step.id || 'unknown',
        status: 'FAILED',
        error: 'Invalid step definition: missing id or action.',
      };
    }

    // Execute action step
    const output: Record<string, unknown> = {
      executedAction: step.action,
      timestamp: new Date().toISOString(),
      status: 'PROCESSED',
    };

    return {
      stepId: step.id,
      status: 'COMPLETED',
      output,
    };
  }
}
