import { requireAuth } from '@/server/auth/session';

type ExecutionProps = {
  params: Promise<{
    executionId: string;
  }>;
};

const Execution = async ({ params }: ExecutionProps) => {
  await requireAuth();
  const { executionId } = await params;
  return <div>Execution ID: {executionId}</div>;
};

export default Execution;
