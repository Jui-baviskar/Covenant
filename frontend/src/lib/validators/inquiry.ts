import { z } from 'zod';

export const inquiryFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name')
    .max(80, 'Please keep your name under 80 characters'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email')
    .max(254, 'Please enter a valid email'),
  message: z
    .string()
    .trim()
    .min(10, 'Please tell us a little more (at least 10 characters)')
    .max(2000, 'Please keep your message under 2000 characters'),
});

export type InquiryFormValues = z.infer<typeof inquiryFormSchema>;
