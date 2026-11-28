import * as z from "zod";

export const CashoutSchema = z.object({
  details: z.string().min(1, "details Required"),
  phone: z
    .string()
    .min(1, "Phone number required")
    .regex(/^01[1250][0-9]{8}$/, "Enter a valid Egyption number"),
  city: z.string().min(1, "City Required"),
});
