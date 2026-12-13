import { PAGINATION } from '@/config/constants';
import prisma from '@/server/clients/prisma';
import {
  createTRPCRouter,
  premiumProcedure,
  protectedProcedure,
} from '@/trpc/init';
import { z } from 'zod';

export const workflowRouter = createTRPCRouter({
  getAllWorkflows: protectedProcedure
    .input(
      z.object({
        page: z.number().default(PAGINATION.DEFAULT_PAGE),
        size: z
          .number()
          .max(PAGINATION.MAX_ITEMS_PER_PAGE)
          .min(PAGINATION.MIN_ITEMS_PER_PAGE)
          .default(PAGINATION.DEFAULT_ITEMS_PER_PAGE),
        q: z.string().default(''),
      })
    )
    .query(async ({ ctx, input }) => {
      const { page, size, q } = input;
      const [workflows, totalCount] = await Promise.all([
        prisma.workflow.findMany({
          skip: (page - 1) * size,
          take: size,
          where: {
            userId: ctx.auth.user.id,
            name: {
              contains: q,
              mode: 'insensitive',
            },
          },
          orderBy: {
            updatedAt: 'desc',
          },
        }),
        prisma.workflow.count({
          where: {
            userId: ctx.auth.user.id,
            name: {
              contains: q,
              mode: 'insensitive',
            },
          },
        }),
      ]);
      const totalPages = Math.ceil(totalCount / size);
      const hasNextPage = page < totalPages;
      const hasPrevPage = page > 1;
      return {
        success: true,
        message: 'All workflows',
        data: {
          workflows,
          page,
          size,
          totalCount,
          totalPages,
          hasNextPage,
          hasPrevPage,
          q,
        },
      };
    }),
  getWorkflow: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const workflow = await prisma.workflow.findUniqueOrThrow({
        where: {
          id: input.id,
          userId: ctx.auth.user.id,
        },
      });
      return {
        success: true,
        message: `Workflow fetched successfully`,
        data: {
          workflow,
        },
      };
    }),
  createWorkflow: premiumProcedure
    .input(
      z.object({
        name: z.string().trim().min(1).max(200),
      })
    )
    .mutation(({ ctx, input }) => {
      return prisma.workflow.create({
        data: {
          name: input.name,
          userId: ctx.auth.user.id,
        },
      });
    }),
  updateWorkflowName: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().trim().min(1).max(200),
      })
    )
    .mutation(({ ctx, input }) => {
      return prisma.workflow.update({
        data: {
          name: input.name,
        },
        where: {
          id: input.id,
          userId: ctx.auth.user.id,
        },
      });
    }),
  deleteWorkflow: protectedProcedure
    .input(
      z.object({
        id: z.string(),
      })
    )
    .mutation(({ ctx, input }) => {
      return prisma.workflow.delete({
        where: {
          id: input.id,
          userId: ctx.auth.user.id,
        },
      });
    }),
});
