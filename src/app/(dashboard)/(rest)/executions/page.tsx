import { requireAuth } from '@/server/auth/session';

const Executions = async () => {
  await requireAuth();
  return <div>Executions</div>;
};

export default Executions;
