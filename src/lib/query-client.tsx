// src/lib/query-provider.tsx
'use client';

import { toast } from 'sonner';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { useState } from 'react';

export default function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, 
      retry: 1,
      refetchOnWindowFocus: false,
      // Thêm cái này để tránh việc khi API lỗi nó hiện data cũ mờ mờ
      placeholderData: (previousData: any) => previousData, 
    },
    mutations: {
      // Cấu hình Global cho các lệnh POST/PUT/DELETE (như Login, Update)
      onError: (error: any) => {
        // Nếu ông giáo muốn tất cả lỗi Mutation đều tự bắn toast
        toast.error(error.message || 'Có lỗi xảy ra, ông giáo ơi!');
      }
    }
  },
}));

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}