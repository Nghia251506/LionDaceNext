import { fetchData } from '@/lib/api-client';
import { LoginRequest, AuthResponse } from '../types';
import { UserDetailResponse } from '@/features/user/types';

export const authApi = {
    login: (data: LoginRequest) => 
        fetchData<AuthResponse>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(data),
    }),

    refreshToken: () => 
        fetchData<AuthResponse>('/auth/refresh-token', {
        method: 'POST',
    }),

    logout: () => 
        fetchData<void>('/auth/logout', {
        method: 'POST',
    }),
    getMe: () => 
        fetchData<UserDetailResponse>('/auth/me', {
        method: 'GET',
    })
}