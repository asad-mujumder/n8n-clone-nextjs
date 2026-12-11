import PrefetchBoundary from '@/components/app/prefetch-boundary';
import WorkflowConatiner from '@/features/workflow/components/workflow-container';
import WorkflowsList from '@/features/workflow/components/workflow-list';
import { loadWorkflowsSearchParams } from '@/features/workflow/server/load-search-params';
import { prefetchWorkflows } from '@/features/workflow/server/prefetch';
import { requireAuth } from '@/server/auth/session';
import type { SearchParams } from 'nuqs/server';

type WorkflowsPageProps = {
  searchParams: Promise<SearchParams>;
};

const WorkflowsPage = async ({ searchParams }: WorkflowsPageProps) => {
  await requireAuth();
  const sp = await loadWorkflowsSearchParams(searchParams);
  prefetchWorkflows(sp);
  return (
    <WorkflowConatiner>
      <PrefetchBoundary>
        <WorkflowsList />
      </PrefetchBoundary>
    </WorkflowConatiner>
  );
};

export default WorkflowsPage;
