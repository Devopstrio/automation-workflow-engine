import { describe, it, expect } from 'vitest';
import { AutomationWorkflowEngine } from '../src/engine/workflow_engine.js';

describe('AutomationWorkflowEngine Integration Tests', () => {
  const engine = new AutomationWorkflowEngine();

  it('should execute end-to-end DAG workflow graph successfully', async () => {
    const summary = await engine.runWorkflow({
      id: 'wf-infra-provision',
      name: 'Provision Cloud Infrastructure Workflow',
      steps: [
        { id: 'step-1', name: 'Create Network', action: 'aws.vpc.create' },
        { id: 'step-2', name: 'Deploy Subnets', action: 'aws.subnet.create' },
      ],
    });

    expect(summary.status).toBe('SUCCESS');
    expect(summary.completedSteps).toBe(2);
    expect(summary.totalSteps).toBe(2);
  });

  it('should fail gracefully for empty workflow definition', async () => {
    const summary = await engine.runWorkflow({
      id: 'wf-empty',
      name: 'Empty Workflow',
      steps: [],
    });

    expect(summary.status).toBe('FAILED');
    expect(summary.completedSteps).toBe(0);
  });
});
