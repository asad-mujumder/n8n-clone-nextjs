'use client';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { checkout } from '@/lib/auth-client';
import { MouseEvent, useState } from 'react';
import { toast } from 'sonner';

interface UpgradeToProModalProps {
  open: boolean;
  setOpen: (_open: boolean) => void;
}

const UpgradeToProModal = ({ open, setOpen }: UpgradeToProModalProps) => {
  const [pending, setPending] = useState<boolean>(false);

  const handleUpgrade = async (e: MouseEvent) => {
    e.preventDefault();
    setPending(true);

    try {
      const { error } = await checkout({ slug: 'pro' });
      if (error) throw new Error(error.message);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Checkout failed');
    } finally {
      setPending(false);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={(v) => !pending && setOpen(v)}>
      {/* (v) => !pending && setOpen(v) means: if a checkout is pending, ignore the close request; otherwise forward it to the parent's setOpen. */}
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Upgrade to Pro</AlertDialogTitle>
          <AlertDialogDescription>
            You need an active subscription to perform this action. Upgrade to
            Pro to unlock all features.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={pending}>Cancel</AlertDialogCancel>
          <AlertDialogAction disabled={pending} onClick={handleUpgrade}>
            {pending ? 'Redirecting...' : 'Upgrade Now'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default UpgradeToProModal;
