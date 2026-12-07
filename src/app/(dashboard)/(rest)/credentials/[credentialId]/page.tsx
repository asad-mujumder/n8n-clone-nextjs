import { requireAuth } from '@/server/auth/session';

type CredentialProps = {
  params: Promise<{
    credentialId: string;
  }>;
};

const Credential = async ({ params }: CredentialProps) => {
  await requireAuth();
  const { credentialId } = await params;
  return <div>Credential ID: {credentialId}</div>;
};

export default Credential;
