import { requireAuth } from '@/server/auth/session';

const Workflows = async () => {
  await requireAuth();
  return <div>Workflows</div>;
};

export default Workflows;
