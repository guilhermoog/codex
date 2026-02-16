import { z } from 'zod';

export const signupSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  cpf: z.string().min(11),
  role: z.enum(['artist', 'producer', 'studio_owner'])
});

export const bookingSchema = z.object({
  studioId: z.string().uuid(),
  bookingDate: z.string(),
  startTime: z.string(),
  endTime: z.string(),
  totalPrice: z.number().positive()
});
