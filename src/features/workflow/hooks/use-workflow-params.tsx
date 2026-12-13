'use client';

import { useParams } from 'next/navigation';

export const useWorkflowParams = () => {
  const { workflowId } = useParams<{ workflowId: string }>();
  return { id: workflowId };
};
