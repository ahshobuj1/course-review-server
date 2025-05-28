import { z } from 'zod';

const courseTagsValidation = z.object({
  name: z.string().optional(),
  isDeleted: z.boolean().optional(),
});

const createCourseValidation = z.object({
  title: z.string(),
  instructor: z.string(),
  categoryId: z.string(),
  price: z.number(),
  tags: z.array(courseTagsValidation).optional(),
  startDate: z.string(),
  endDate: z.string(),
  language: z.string(),
  provider: z.string(),
  details: z.object({
    level: z.enum(['Beginner', 'Intermediate', 'Advanced']),
    description: z.string(),
  }),
});

const updateCourseValidation = z.object({
  title: z.string().optional(),
  instructor: z.string().optional(),
  categoryId: z.string().optional(),
  price: z.number().optional(),
  tags: z.array(courseTagsValidation).optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  language: z.string().optional(),
  provider: z.string().optional(),
  details: z
    .object({
      level: z.enum(['Beginner', 'Intermediate', 'Advanced']).optional(),
      description: z.string().optional(),
    })
    .optional(),
});

export const courseValidations = {
  createCourseValidation,
  updateCourseValidation,
};
