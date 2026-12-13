'use client';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SidebarTrigger } from '@/components/ui/sidebar';
import {
  useGetWorkflow,
  useUpdateWorkflowName,
} from '@/features/workflow/hooks/use-workflow';
import { SaveIcon } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { toast } from 'sonner';

type EditorHeaderProps = {
  workflowId: string;
};

const EditorSaveButton = ({ workflowId }: EditorHeaderProps) => {
  return (
    <Button onClick={() => {}} disabled={false}>
      <SaveIcon size={16} />
      Save
    </Button>
  );
};

const EditorBreadcrumb = ({ workflowId }: EditorHeaderProps) => {
  return (
    <Breadcrumb className="min-w-0 flex-1 text-sm md:text-xs/relaxed">
      <BreadcrumbList className="flex-nowrap">
        <BreadcrumbItem className="shrink-0">
          <BreadcrumbLink asChild>
            <Link href="/workflows" prefetch>
              workflows
            </Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator className="shrink-0" />
        <BreadcrumbItem className="max-w-xl min-w-0 flex-1 cursor-pointer">
          <EditorNameInput workflowId={workflowId} />
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
};

const EditorNameInput = ({ workflowId }: EditorHeaderProps) => {
  const { workflow } = useGetWorkflow(workflowId);
  const { mutate, isPending } = useUpdateWorkflowName();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(workflow.name);

  useEffect(() => {
    if (isEditing && inputRef.current != null) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleUpdate = () => {
    setIsEditing(false);

    const nextName = name.trim();
    if (nextName.length === 0) {
      toast.error('Name cannot be empty', { position: 'top-center' });
      setName(workflow.name);
      return;
    } else if (nextName === workflow.name) {
      setName(workflow.name);
      return;
    }

    mutate(
      { id: workflowId, name: nextName },
      {
        onError: () => {
          setName(workflow.name);
        },
      }
    );
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleUpdate();
    } else if (e.key === 'Escape') {
      setName(workflow.name);
      setIsEditing(false);
    }
  };

  if (isEditing) {
    return (
      <Input
        ref={inputRef}
        value={name}
        onBlur={handleUpdate}
        onKeyDown={handleKeyDown}
        onChange={(e) => {
          setName(e.target.value);
        }}
        disabled={isPending}
        className="w-full min-w-0"
      />
    );
  }
  return (
    <BreadcrumbPage
      className="w-full truncate rounded-md border border-transparent px-2
        py-0.5 outline-none hover:border-ring hover:bg-input/20 hover:ring-2
        hover:ring-ring/30"
      onClick={() => setIsEditing(true)}
    >
      {name} {/* Optimistic UI */}
    </BreadcrumbPage>
  );
};

const EditorHeader = ({ workflowId }: EditorHeaderProps) => {
  return (
    <header
      className="flex h-14 shrink-0 items-center justify-between gap-2 border-b
        px-4"
    >
      <div className="md:hidden">
        <SidebarTrigger />
      </div>
      <EditorBreadcrumb workflowId={workflowId} />
      <EditorSaveButton workflowId={workflowId} />
    </header>
  );
};

export default EditorHeader;
