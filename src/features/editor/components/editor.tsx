'use client';

import { useGetWorkflow } from '@/features/workflow/hooks/use-workflow';

type EditorProps = {
  workflowId: string;
};

const Editor = ({ workflowId }: EditorProps) => {
  const { workflow } = useGetWorkflow(workflowId);
  return (
    <div>
      <h1>{workflow.name}</h1>
    </div>
  );
};

export default Editor;
