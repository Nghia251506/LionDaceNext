import { fetchData } from '@/lib/api-client'
import {
    UserDetailResponse,
    UserCreateRequest,
    UserUpdateRequest,
    UserSummaryResponse
} from '../types'
import {PageResponse} from "@/common/types/api"
export const tenantApi = {
    create: (data: UserCreateRequest) =>
        fetchData<UserDetailResponse>('/users/register', {
            method: 'POST',
            body: JSON.stringify(data)
        }),
    verifyAccount: (token: string) =>
        fetchData<string>(`/users/verify?token=${token}`, {
            method: 'GET'
        }),
    getAllUserByTenant: (tenantId: number) =>
        fetchData<PageResponse<UserSummaryResponse>>(`/users/tenant/${tenantId}`, {
            method: 'GET'
        }),
    searchUserByTenant: (tenantId: number, keyword: string) =>
        fetchData<PageResponse<UserSummaryResponse>>(`/users/tenant/${tenantId}/search?keyword=${keyword}`, {
            method: 'GET'
        }),
    profilePublic: (tenantCode: string, slug: string) =>
        fetchData<UserDetailResponse>(`/users/p/${tenantCode}/${slug}`, {
            method: 'GET'
        }),
    changeStatusUser: (userId: number, status: boolean) =>
        fetchData<UserDetailResponse>(`/users/${userId}/status?active=${status}`, {
            method: 'PATCH'
        }),
    changePassword: (userId: number, oldPassword: string, newPassword: string) =>
        fetchData<UserDetailResponse>(`/users/${userId}/change-password?userId=${userId}&oldPassword=${oldPassword}&newPassword=${newPassword}`, {
            method: 'POST'
        }),
    updateProfile: (data: UserUpdateRequest) => 
        fetchData<UserDetailResponse>(`/users/profile`, {
            method: 'PUT',
            body: JSON.stringify(data)
        }),
    getUserById: (userId: number) =>
        fetchData<UserDetailResponse>(`/users/${userId}`, {
            method: 'GET'
        })
}