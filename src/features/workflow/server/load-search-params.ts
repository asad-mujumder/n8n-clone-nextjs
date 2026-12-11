import { createLoader } from 'nuqs/server';
import { workflowsSearchParams } from '../search-params';

export const loadWorkflowsSearchParams = createLoader(workflowsSearchParams);
