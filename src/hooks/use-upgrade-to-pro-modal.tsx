import UpgradeToProModal from '@/components/app/modals/upgrade-to-pro-modal';
import { TRPCClientError } from '@trpc/client';
import { useState } from 'react';

// This only opens modal on error. It doesn't handle close directly.
// That is done by Shadcn AlertDialog itself.
// It comes from Radix UI (shadcn's AlertDialog wraps it).
// Radix calls onOpenChange(false) when the user presses Escape, clicks Cancel, or clicks the action button.
export const useUpgradeToProModal = () => {
  const [open, setOpen] = useState<boolean>(false);

  const handleError = (error: unknown) => {
    if (error instanceof TRPCClientError && error.data?.code === 'FORBIDDEN') {
      setOpen(true);
      return true;
    }
    return false;
  };

  return {
    handleError,
    modal: <UpgradeToProModal open={open} setOpen={setOpen} />,
  };
};
