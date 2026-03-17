import { UserDetailResponse } from "@/features/user/types";

export interface LoginRequest {
    username: string;
    password: string;
}

export interface AuthResponse{
    accessToken: string;
    refreshToken: string;
    user: UserDetailResponse;
}