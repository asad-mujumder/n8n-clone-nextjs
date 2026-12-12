import PrefetchBoundary from '@/components/app/prefetch-boundary';
import { ErrorView } from '@/components/app/rest-entity/error-view';
import { LoadingView } from '@/components/app/rest-entity/loading-view';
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
      <PrefetchBoundary
        errorFallback={<ErrorView message="Error loading workflows" />}
        suspenseFallback={<LoadingView message="Loading workflows..." />}
      >
        <WorkflowsList />
      </PrefetchBoundary>
    </WorkflowConatiner>
  );
};

export default WorkflowsPage;
