import { useMutation, useQuery } from '@tanstack/react-query';
import { tenantApi } from '../services/tenant-api';
import { toast } from 'sonner';

// Hook đăng ký
export const useRegisterTenant = () => {
  return useMutation({
    mutationFn: tenantApi.register,
    onSuccess: () => {
      toast.success('Gửi yêu cầu thành công! Check mail kích hoạt đi ông giáo.');
    },
    onError: (error: any) => {
      toast.error(error.message || 'Lỗi đăng ký rồi!');
    }
  });
};

// Hook lấy chi tiết (Dùng cho trang landing của từng đội lân)
export const useTenantDetail = (slug: string) => {
  return useQuery({
    queryKey: ['tenant-detail', slug],
    queryFn: () => tenantApi.getDetail(slug),
    enabled: !!slug,
  });
};