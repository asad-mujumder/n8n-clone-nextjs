import PrefetchBoundary from '@/components/app/prefetch-boundary';
import { ErrorView } from '@/components/app/rest-entity/error-view';
import { LoadingView } from '@/components/app/rest-entity/loading-view';
import Editor from '@/features/editor/components/editor';
import EditorHeader from '@/features/editor/components/editor-header';
import { prefetchGetWorkflow } from '@/features/workflow/server/prefetch';
import { requireAuth } from '@/server/auth/session';

type WorkflowPageProps = {
  params: Promise<{
    workflowId: string;
  }>;
};

const WorkflowPage = async ({ params }: WorkflowPageProps) => {
  await requireAuth();
  const { workflowId } = await params;
  prefetchGetWorkflow({ id: workflowId });
  return (
    <PrefetchBoundary
      errorFallback={<ErrorView message="Error loading workflow" />}
      suspenseFallback={<LoadingView message={`Loading workflow...`} />}
    >
      <div className="flex h-full w-full flex-col">
        <EditorHeader workflowId={workflowId} />
        <main className="flex-1 overflow-auto p-4 md:p-6">
          <Editor workflowId={workflowId} />
        </main>
      </div>
    </PrefetchBoundary>
  );
};

export default WorkflowPage;
