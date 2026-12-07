'use client';

import { useRouter } from 'next/navigation';
import { signOut } from '@/lib/auth-client';
import { Button } from '../ui/button';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';

const LogoutBtn = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  return (
    <Button
      type="button"
      size="lg"
      onClick={async () => {
        await signOut({
          fetchOptions: {
            onSuccess: () => {
              queryClient.clear();
              router.replace('/login');
              router.refresh();
            },
            onError: (context) => {
              toast.error(context.error.message, { position: 'top-center' });
            },
          },
        });
      }}
    >
      Log out
    </Button>
  );
};

export default LogoutBtn;
