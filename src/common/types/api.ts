export interface ApiResponse<T> {
  code: number;
  message: string;
  data?: T;
  errors?: Record<string, string>;
  timestamp: number;
}

// (Phân trang)
export interface PageResponse<T> {
  content: T[];              // JSON ông gửi là "content", không phải "items"
  totalElements: number;     // Tổng số bản ghi (ví dụ: 1)
  totalPages: number;        // Tổng số trang (ví dụ: 1)
  size: number;              // Số lượng phần tử mỗi trang (ví dụ: 5)
  number: number;            // Số trang hiện tại (Spring bắt đầu từ 0)
  numberOfElements: number;  // Số lượng phần tử thực tế trong trang này (ví dụ: 1)
  first: boolean;            // Có phải trang đầu không?
  last: boolean;             // Có phải trang cuối không?
  empty: boolean;            // Trang này có trống không?
}