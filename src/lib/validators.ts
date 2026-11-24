import { z } from 'zod';

/**
 * Zod schema for validating customer checkout details.
 * Enforces Indian-specific formats for phone numbers and PIN codes.
 */
export const customerDetailsSchema = z.object({
  fullName: z
    .string()
    .min(1, 'Full name is required')
    .min(2, 'Name must be at least 2 characters'),

  phone: z
    .string()
    .min(1, 'Phone number is required')
    .regex(
      /^[6-9]\d{9}$/,
      'Enter a valid 10-digit Indian mobile number'
    ),

  address: z
    .string()
    .min(1, 'Delivery address is required')
    .min(10, 'Address must be at least 10 characters'),

  state: z
    .string()
    .min(1, 'State is required'),

  city: z
    .string()
    .min(1, 'City/District is required')
    .min(2, 'City must be at least 2 characters'),

  pincode: z
    .string()
    .min(1, 'PIN code is required')
    .regex(
      /^[1-9]\d{5}$/,
      'Enter a valid 6-digit Indian PIN code'
    ),
});

/** Inferred TypeScript type from the customer details Zod schema */
export type CustomerDetailsFormData = z.infer<typeof customerDetailsSchema>;
