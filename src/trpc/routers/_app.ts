import { inngest } from '@/server/inngest/client';
import { createTRPCRouter, protectedProcedure } from '../init';
import prisma from '@/server/clients/prisma';

export const appRouter = createTRPCRouter({
  testAi: protectedProcedure.mutation(async () => {
    // const { text } = await generateText({
    //   model: google('gemini-3.5-flash-lite'),
    //   prompt: 'Describe Bangladesh in 5 words.',
    // });

    await inngest.send({
      name: 'ai/test.response',
      data: {
        prompt: 'Capital of Bangladesh?',
      },
    });

    return { success: true, message: 'AI job queued' };
  }),
  getProfile: protectedProcedure.query(({ ctx }) => {
    return prisma.user.findUnique({
      where: {
        id: ctx.auth.user.id,
      },
    });
  }),
  getWorkflows: protectedProcedure.query(() => {
    return prisma.workflow.findMany({ take: 10 });
  }),
  createWorkflow: protectedProcedure.mutation(async () => {
    await inngest.send({
      name: 'workflow/execution.created',
      data: {
        name: 'Best workflow',
      },
    });
    return { success: true, message: 'Job queued' };
  }),
});

export type AppRouter = typeof appRouter;
