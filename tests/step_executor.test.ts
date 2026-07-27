import { describe, it, expect } from 'vitest';
import { StepExecutor } from '../src/engine/step_executor.js';

describe('StepExecutor Unit Tests', () => {
  const executor = new StepExecutor();

  it('should execute a valid workflow step successfully', async () => {
    const res = await executor.executeStep({
      id: 'step-1',
      name: 'Provision Cloud Resource',
      action: 'cloud.provision',
    });

    expect(res.status).toBe('COMPLETED');
    expect(res.stepId).toBe('step-1');
    expect(res.output?.executedAction).toBe('cloud.provision');
  });

  it('should fail when step parameters are missing', async () => {
    const res = await executor.executeStep({
      id: '',
      name: 'Invalid Step',
      action: '',
    });

    expect(res.status).toBe('FAILED');
    expect(res.error).toBeDefined();
  });
});
