// src/lib/api-client.ts
import { ApiResponse } from '@/common/types/api';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1';

export async function fetchData<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${BASE_URL}${endpoint}`;
  
  const headers = new Headers({
    'Content-Type': 'application/json',
    ...options.headers,
  });

  const response = await fetch(url, {
    ...options,
    headers,
  });

  // Chuyển response sang định dạng ApiResponse mà ông giáo định nghĩa ở BE
  const result: ApiResponse<T> = await response.json();

  if (!response.ok) {
    // Nếu có lỗi (4xx, 5xx), ném nguyên cục result về để TanStack Query xử lý
    throw result; 
  }

  // Nếu thành công, chỉ trả về cục data để FE dùng cho gọn
  return result.data as T; 
}