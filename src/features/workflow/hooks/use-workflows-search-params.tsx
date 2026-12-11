import { useQueryStates } from 'nuqs';
import { workflowsSearchParams } from '../search-params';

export const useWorkflowsSearchParams = () => {
  return useQueryStates(workflowsSearchParams);
};
