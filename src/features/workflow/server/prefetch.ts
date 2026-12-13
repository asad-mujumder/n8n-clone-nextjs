import { trpc, prefetch } from '@/trpc/server';
import { inferInput } from '@trpc/tanstack-react-query';

type GetAllWorkflowsInput = inferInput<typeof trpc.workflow.getAllWorkflows>;

/**
 * Prefetch all workflows
 */
export const prefetchWorkflows = (params: GetAllWorkflowsInput) => {
  return prefetch(trpc.workflow.getAllWorkflows.queryOptions(params));
};

type GetWorkflowInput = inferInput<typeof trpc.workflow.getWorkflow>;
/**
 * Prefetch get workflow with ID
 */
export const prefetchGetWorkflow = (params: GetWorkflowInput) => {
  return prefetch(trpc.workflow.getWorkflow.queryOptions(params));
};
