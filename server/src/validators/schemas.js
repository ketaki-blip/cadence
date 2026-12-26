import { z } from 'zod';
import { STATUSES } from '../models/Application.js';

// A string field whose "missing" error reads like a human wrote it,
// instead of zod's default "expected string, received undefined"
const requiredString = (label) => z.string({ error: `${label} is required` });

const optionalDate = z
  .union([z.coerce.date(), z.literal(''), z.null()])
  .optional()
  .transform((v) => (v === '' ? null : v));

const safeHttpUrl = z
  .string()
  .trim()
  .url('Job URL must be a valid URL')
  .refine(
    (value) => {
      try {
        const protocol = new URL(value).protocol;
        return protocol === 'http:' || protocol === 'https:';
      } catch {
        return false;
      }
    },
    { message: 'Job URL must start with http:// or https://' }
  );

export const registerSchema = z.object({
  name: requiredString('Name').trim().min(2, 'Name must be at least 2 characters').max(60),
  email: requiredString('Email').trim().toLowerCase().email('Enter a valid email'),
  password: requiredString('Password')
    .min(8, 'Password must be at least 8 characters')
    .max(100)
    .regex(/[A-Za-z]/, 'Password must contain a letter')
    .regex(/[0-9]/, 'Password must contain a number'),
});

export const loginSchema = z.object({
  email: requiredString('Email').trim().toLowerCase().email('Enter a valid email'),
  password: requiredString('Password').min(1, 'Password is required'),
});

const applicationBase = z.object({
  company: requiredString('Company').trim().min(1, 'Company is required').max(100),
  role: requiredString('Role').trim().min(1, 'Role is required').max(100),
  status: z.enum(STATUSES).default('applied'),
  location: z.string().trim().max(100).optional(),
  jobUrl: z.union([safeHttpUrl, z.literal('')]).optional(),
  salary: z.string().trim().max(50).optional(),
  appliedDate: optionalDate,
  followUpDate: optionalDate,
  notes: z.string().max(2000).optional(),
});

const datesInOrder = (obj) => {
  if (obj.appliedDate instanceof Date && obj.followUpDate instanceof Date) {
    return obj.followUpDate >= obj.appliedDate;
  }
  return true;
};

export const createApplicationSchema = applicationBase.refine(datesInOrder, {
  message: 'Follow-up date cannot be before the applied date',
  path: ['followUpDate'],
});

// PATCH: every field optional, but at least one must be present
export const updateApplicationSchema = applicationBase
  .partial()
  .extend({ status: z.enum(STATUSES).optional() })
  .refine((obj) => Object.keys(obj).length > 0, {
    message: 'Provide at least one field to update',
  })
  .refine(datesInOrder, {
    message: 'Follow-up date cannot be before the applied date',
    path: ['followUpDate'],
  });

export const exportQuerySchema = z.object({
  status: z.enum(STATUSES).optional(),
  search: z.string().trim().max(100).optional(),
});

export const listQuerySchema = exportQuerySchema.extend({
  sort: z.enum(['newest', 'oldest', 'company', 'followUp']).default('newest'),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});
