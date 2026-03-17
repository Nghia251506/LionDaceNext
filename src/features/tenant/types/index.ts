export interface TenantRegistrationRequest {
  name: string;
  email: string;
  phone: string;
  slug: string;
}

export interface TenantDetailResponse {
  id: number;
  name: string;
  tenantCode: string;
  slug: string;
  domain: string;
  email: string;
  logo: string;
  active: boolean;
  planType: string;
  statusConfirm: string;
  createdAt: string; // ISO Date string
}

export interface TenantSummaryResponse {
  id: number;
  name: string;
  slug: string;
  logo: string;
}