import { useMutation, useQuery } from '@tanstack/react-query';
import { fetchData } from '@/lib/api-client';
import { useAuthStore } from '../store/auth-store';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { AuthResponse, LoginRequest } from '../types';
import {useQueryClient} from '@tanstack/react-query';
import { authApi } from '../services/auth-api';
import { UserDetailResponse } from '@/features/user/types';
import { useEffect } from 'react';

export const useLogin = () => {
  const setUser = useAuthStore((state) => state.setUser);
  const router = useRouter();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: LoginRequest) => 
      fetchData<AuthResponse>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(body),
      }),
    onSuccess: (data) => {
      // Giả sử BE trả về { accessToken: '...', user: {...} }
      Cookies.set('auth_token', data.accessToken, { expires: 7 }); // Lưu token 7 ngày
      setUser(data.user);
      queryClient.clear();
      toast.success('Đăng nhập thành công! Chào mừng bạn trở lại.');
      router.push('/'); // Login xong đẩy vào trang quản trị
    },
    onError: (error: any) => {
      toast.error(error.message || 'Tài khoản hoặc mật khẩu không chính xác!');
    }
  });
};

export const useMe = () => {
  const {setUser} = useAuthStore();
  const query = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: () => authApi.getMe(),
    enabled: !!Cookies.get('auth_token'),
    // v5 không cho để onSuccess ở đây nữa
  });
  useEffect(() => {
    if (query.data) {
      setUser(query.data);
    }
    if (query.isError) {
      Cookies.remove('auth_token');
      setUser(null);
    }
  }, [query.data, query.isError, setUser]);

  return query;
}