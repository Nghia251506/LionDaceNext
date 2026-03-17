export interface UserDetailResponse{
    id: number;
    username: string;
    email: string;
    phone: string;
    fullName: string;
    slug: string;
    seniority: number;
    avatar: string;
    tenantId: number;
    tenantName: string;
    roleName: string;
    status: string;
    isActive: boolean;
    permissions: string[];
}

export interface UserCreateRequest{
    username: string;
    password: string;
    email: string;
    phone: string;
    fullName: string;
}

export interface UserUpdateRequest{
    id: number;
    fullName: string;
    avatar: string;
    phone: string;
    email: string;
}

export interface UserSummaryResponse {
    id: number;
    fullName: string;
    email: string;
    phone: string;
    slug: string;
    tenantId: number;
    tenantCode: string;
    isActive: boolean; 
    roleName: string; 
}