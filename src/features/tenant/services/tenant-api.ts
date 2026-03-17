import { fetchData } from '@/lib/api-client';
import { 
  TenantRegistrationRequest, 
  TenantDetailResponse, 
  TenantSummaryResponse 
} from '../types';

export const tenantApi = {
  // Đăng ký đoàn lân mới
  register: (data: TenantRegistrationRequest) => 
    fetchData<TenantDetailResponse>('/tenants/public/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  // Lấy chi tiết đoàn lân qua slug
  getDetail: (slug: string) => 
    fetchData<TenantDetailResponse>(`/tenants/public/detail/${slug}`),

  // Kiểm tra slug đã tồn tại chưa
  checkSlug: (slug: string) => 
    fetchData<boolean>(`/tenants/public/check-slug?slug=${slug}`),

  // Xác thực (Verify) qua email/token
  verify: (token: string) => 
    fetchData<void>(`/tenants/public/verify?token=${token}`),
};