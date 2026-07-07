import { z } from "zod";

export const createClientSchema = z.object({
    fullName: z.string().min(1, "Full Name is required"),
    panNumber: z.string().min(10).max(10),
    dob: z.string(),
    mobile: z.string().min(10).max(10),
    email: z.email(),
    accountType: z.string().min(1),
    segment: z.string().min(1)
});

export type CreateClientForm = z.infer<typeof createClientSchema>;