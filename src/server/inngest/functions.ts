import { inngest } from './client';
import prisma from '../clients/prisma';
import { generateText } from 'ai';
import { google } from '@ai-sdk/google';
import * as Sentry from '@sentry/nextjs';

export const createWorkflow = inngest.createFunction(
  {
    id: 'create-workflow-func',
    triggers: { event: 'workflow/execution.created' },
    retries: 3,
  },
  async ({ event, step }) => {
    // Fetching Video
    await step.sleep('fetching-video', '2s');

    // Transcribing Video
    await step.sleep('transcribing-video', '2s');

    // Sending transcription to AI
    await step.sleep('sending-to-ai', '2s');

    await step.run('create-workflow', async () => {
      return prisma.workflow.create({
        data: { name: event.data.name },
      });
    });
  }
);

export const testAi = inngest.createFunction(
  {
    id: 'test-ai-func',
    triggers: { event: 'ai/test.response' },
    retries: 2,
  },
  async ({ event, step }) => {
    await step.sleep('fetching-data', '5s');

    // Call this at the start of each conversation
    Sentry.setConversationId('test-ai');

    const { steps } = await step.ai.wrap('test-ai-response', generateText, {
      model: google('gemini-3.5-flash-lite'),
      system: 'You are a helpful assistant.',
      prompt: 'Capital of Bangladesh?',
      experimental_telemetry: {
        isEnabled: true,
        functionId: 'test_ai',
        recordInputs: true,
        recordOutputs: true,
      },
    });

    return { steps };
  }
);
