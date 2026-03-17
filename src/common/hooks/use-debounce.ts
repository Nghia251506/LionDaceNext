import { useState, useEffect } from 'react';

/**
 * Hook giúp trì hoãn giá trị trả về cho đến khi người dùng ngừng thao tác 
 * sau một khoảng thời gian nhất định (mặc định 500ms).
 */
export function useDebounce<T>(value: T, delay: number = 500): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // 1. Thiết lập một timer để cập nhật giá trị sau khoảng delay
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // 2. Cleanup function: Nếu value thay đổi trước khi hết delay, 
    // timer cũ sẽ bị xóa và bắt đầu lại timer mới.
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]); // Lắng nghe sự thay đổi của value và delay

  return debouncedValue;
}