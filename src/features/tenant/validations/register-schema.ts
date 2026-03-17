import { z } from 'zod';

export const registerTenantSchema = z.object({
  name: z.string().min(1, 'Tên đoàn lân không được để trống'),
  email: z.string().email('Email không đúng định dạng'),
  phone: z.string().min(10, 'Số điện thoại không hợp lệ'),
  slug: z
    .string()
    .min(1, 'Slug không được để trống')
    .regex(/^[a-z0-9-]+$/, 'Slug chỉ chứa chữ thường, số và dấu gạch ngang'),
});

export type RegisterTenantInput = z.infer<typeof registerTenantSchema>;