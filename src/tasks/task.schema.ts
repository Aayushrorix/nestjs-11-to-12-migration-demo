import { z } from 'zod';

export const createTaskSchema = z.object({
  title: z.string().trim().min(1).max(120),
});
export type CreateTaskInput = z.infer<typeof createTaskSchema>;

export const updateTaskSchema = z.object({
  done: z.boolean().optional(),
});
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
