import { z } from 'zod';

export const inquirySchema = z.object({
  name: z
    .string({ required_error: 'Name is required' })
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(120, 'Name must be at most 120 characters'),
  email: z
    .string({ required_error: 'Email is required' })
    .trim()
    .email('Please provide a valid email address')
    .max(254, 'Email must be at most 254 characters'),
  company: z
    .string()
    .trim()
    .max(160, 'Company must be at most 160 characters')
    .optional()
    .or(z.literal('').transform(() => undefined)),
  phone: z
    .string()
    .trim()
    .max(40, 'Phone must be at most 40 characters')
    .optional()
    .or(z.literal('').transform(() => undefined)),
  message: z
    .string({ required_error: 'Message is required' })
    .trim()
    .min(10, 'Message must be at least 10 characters')
    .max(4000, 'Message must be at most 4000 characters'),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
