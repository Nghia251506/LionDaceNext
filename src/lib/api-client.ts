import { ApiResponse } from '@/common/types/api';
import Cookies from 'js-cookie'; // Đừng quên import thằng này

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1';

export async function fetchData<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${BASE_URL}${endpoint}`;
  
  // 1. Bốc Token từ Cookie ra
  const token = Cookies.get('auth_token');

  const headers = new Headers({
    'Content-Type': 'application/json',
    // 2. Nếu có token thì đính vào Header Authorization ngay và luôn
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  });

  const response = await fetch(url, {
    ...options,
    headers,
  });

  // Đọc dữ liệu JSON một lần duy nhất
  const result: ApiResponse<T> = await response.json();

  if (!response.ok) {
    // 3. Xử lý lỗi bảo mật (401 - Unauthorized)
    if (response.status === 401) {
      // Nếu không phải đang ở trang login thì mới đá ra ngoài
      if (typeof window !== 'undefined' && !window.location.pathname.includes('/login')) {
         Cookies.remove('auth_token'); // Xóa token rác
         window.location.href = '/login'; // Đá về trang login
      }
    }

    // Ném nguyên cục result (chứa message lỗi từ Spring Boot) để UI bắt được
    throw result; 
  }

  return result.data as T; 
}