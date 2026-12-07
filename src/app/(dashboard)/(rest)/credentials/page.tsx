import { requireAuth } from '@/server/auth/session';

const Credentials = async () => {
  await requireAuth();
  return <div>Credentials</div>;
};

export default Credentials;
