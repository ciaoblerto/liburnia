import { z } from "zod";

export const reservationSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.email(),
  phone: z.string().min(7).max(24),
  guests: z.coerce.number().int().min(1).max(12),
  reservationAt: z.iso.datetime(),
  notes: z.string().max(400).optional().or(z.literal("")),
});

export type ReservationInput = z.infer<typeof reservationSchema>;
