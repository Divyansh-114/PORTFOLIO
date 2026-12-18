import { z } from 'zod'

const singleLine = (value: string) => !/[\p{Cc}\p{Zl}\p{Zp}]/u.test(value)

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Enter at least 2 characters.').max(80, 'Use 80 characters or fewer.').refine(singleLine, 'Keep your name on one line.'),
  email: z.string().trim().email('Enter a valid email address.').max(254),
  subject: z.string().trim().min(3, 'Enter at least 3 characters.').max(120, 'Use 120 characters or fewer.').refine(singleLine, 'Keep the subject on one line.'),
  message: z.string().trim().min(20, 'Enter at least 20 characters.').max(3000, 'Use 3,000 characters or fewer.'),
  companyWebsite: z.string().max(200).optional(),
})

export type ContactInput = z.infer<typeof contactSchema>
