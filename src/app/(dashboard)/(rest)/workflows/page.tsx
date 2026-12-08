import PrefetchBoundary from '@/components/app/prefetch-boundary';
import WorkflowConatiner from '@/features/workflow/components/workflow-container';
import WorkflowsList from '@/features/workflow/components/workflow-list';
import { prefetchWorkflows } from '@/features/workflow/server/prefetch';
import { requireAuth } from '@/server/auth/session';

const Workflows = async () => {
  await requireAuth();
  prefetchWorkflows();
  return (
    <WorkflowConatiner>
      <PrefetchBoundary>
        <WorkflowsList />
      </PrefetchBoundary>
    </WorkflowConatiner>
  );
};

export default Workflows;
