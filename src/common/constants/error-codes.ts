export const ERROR_CODES = {
  // Nhóm xác thực
  UNAUTHENTICATED: 1001,
  UNAUTHORIZED: 1002,
  VALIDATE_LOGIN: 1010,
  TOKEN_EXPIRED: 4004,

  // Nhóm Đoàn lân (Tenant)
  TENANT_NOT_FOUND: 4041,
  SLUG_ALREADY_EXISTS: 4001,
  REGISTRATION_TIMEOUT: 1011,

  // Nhóm User
  USER_NOT_ACTIVE: 1013,
} as const;

// Tạo một type từ object trên để dùng nếu cần
export type ErrorCodeKeys = keyof typeof ERROR_CODES;