import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { tenantApi } from '../services/user-api'; // Ông check lại đường dẫn nhé
import { toast } from 'sonner';
import { UserCreateRequest, UserUpdateRequest } from '../types';

export const useUser = () => {
  const queryClient = useQueryClient();

  // --- QUERIES (Lấy dữ liệu) ---

  // 1. Lấy danh sách user theo Tenant (có phân trang)
  const useUsersByTenant = (tenantId: number, page = 0, size = 10) => {
    return useQuery({
      queryKey: ['users', 'tenant', tenantId, page, size],
      queryFn: () => tenantApi.getAllUserByTenant(tenantId),
      enabled: !!tenantId, // Chỉ chạy khi có tenantId
    });
  };

  // 2. Tìm kiếm user trong Tenant
  const useSearchUsers = (tenantId: number, keyword: string) => {
    return useQuery({
      queryKey: ['users', 'search', tenantId, keyword],
      queryFn: () => tenantApi.searchUserByTenant(tenantId, keyword),
      enabled: !!keyword && !!tenantId,
    });
  };

  // 3. Lấy chi tiết user theo ID
  const useUserDetail = (userId: number) => {
    return useQuery({
      queryKey: ['users', 'detail', userId],
      queryFn: () => tenantApi.getUserById(userId),
      enabled: !!userId,
    });
  };

  // --- MUTATIONS (Thay đổi dữ liệu) ---

  // 4. Đăng ký/Tạo mới user
  const useCreateUser = () => {
    return useMutation({
      mutationFn: (data: UserCreateRequest) => tenantApi.create(data),
      onSuccess: () => {
        toast.success('Đã gửi email xác thực thành công!');
        queryClient.invalidateQueries({ queryKey: ['users'] }); // Làm mới danh sách user
      },
      onError: (error: any) => {
        toast.error(error.message || 'Lỗi khi tạo thành viên');
      },
    });
  };

  // 5. Cập nhật trạng thái (Active/Inactive)
  const useChangeStatus = () => {
    return useMutation({
      mutationFn: ({ userId, status }: { userId: number; status: boolean }) =>
        tenantApi.changeStatusUser(userId, status),
      onSuccess: () => {
        toast.success('Cập nhật trạng thái thành công!');
        queryClient.invalidateQueries({ queryKey: ['users'] });
      },
    });
  };

  // 6. Cập nhật Profile
  const useUpdateProfile = () => {
    return useMutation({
      mutationFn: (data: UserUpdateRequest) => tenantApi.updateProfile(data),
      onSuccess: () => {
        toast.success('Cập nhật thông tin thành công!');
        queryClient.invalidateQueries({ queryKey: ['users', 'detail'] });
      },
    });
  };

  // 7. Verify Account (Hàm này thường gọi trực tiếp trong useEffect)
  const useVerifyAccount = () => {
    return useMutation({
      mutationFn: (token: string) => tenantApi.verifyAccount(token),
    });
  };

  return {
    useUsersByTenant,
    useSearchUsers,
    useUserDetail,
    useCreateUser,
    useChangeStatus,
    useUpdateProfile,
    useVerifyAccount,
  };
};