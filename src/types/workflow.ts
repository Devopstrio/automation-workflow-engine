export type StepStatus = 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED';

export interface WorkflowStep {
  id: string;
  name: string;
  action: string;
  payload?: Record<string, unknown>;
  dependencies?: string[];
}

export interface StepExecutionResult {
  stepId: string;
  status: StepStatus;
  output?: Record<string, unknown>;
  error?: string;
}

export interface WorkflowDefinition {
  id: string;
  name: string;
  steps: WorkflowStep[];
}

export interface WorkflowExecutionSummary {
  workflowId: string;
  status: 'SUCCESS' | 'FAILED';
  completedSteps: number;
  totalSteps: number;
  results: StepExecutionResult[];
}
