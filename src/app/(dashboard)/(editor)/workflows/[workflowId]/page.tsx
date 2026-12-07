import { requireAuth } from '@/server/auth/session';

type WorkflowProps = {
  params: Promise<{
    workflowId: string;
  }>;
};

const Workflow = async ({ params }: WorkflowProps) => {
  await requireAuth();
  const { workflowId } = await params;
  return <div>Workflow ID: {workflowId}</div>;
};

export default Workflow;
