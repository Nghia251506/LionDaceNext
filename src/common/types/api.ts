export interface ApiResponse<T> {
  code: number;
  message: string;
  data?: T;
  errors?: Record<string, string>;
  timestamp: number;
}

// (Phân trang)
export interface PageResponse<T> {
  items: T[];
  totalElements: number;
  totalPages: number;
  page: number;
  size: number;
}