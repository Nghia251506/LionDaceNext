'use client';

import Link from 'next/link';
import { Button } from 'antd';
import { Home, MoveLeft, Ghost } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-[#fdf2f2] px-6">
      <div className="relative">
        {/* Con ma hoặc hình lân cách điệu đang nhảy múa */}
        <div className="animate-bounce mb-8">
            <Ghost size={120} className="text-primary opacity-20" strokeWidth={1} />
        </div>
        <h1 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[150px] font-black text-primary/10 select-none">
          404
        </h1>
      </div>

      <div className="text-center z-10">
        <h2 className="text-3xl font-black text-[#2E2F3F] uppercase tracking-tighter">
          Ối giời ơi! Lạc đường rồi
        </h2>
        <p className="mt-4 text-slate-500 font-medium max-w-md mx-auto">
          Trang ông giáo đang tìm không tồn tại hoặc đã bị "lân bốc" đi mất rồi. 
          Kiểm tra lại đường dẫn hoặc quay về trang chủ nhé!
        </p>

        <div className="mt-10 flex gap-4 justify-center">
          <Link href="/dashboard">
            <Button 
              type="primary" 
              size="large" 
              icon={<Home size={18} />} 
              className="bg-primary h-12 px-8 rounded-xl font-bold shadow-lg shadow-primary/20 flex items-center gap-2"
            >
              Về trang chủ
            </Button>
          </Link>
          <Button 
            size="large" 
            icon={<MoveLeft size={18} />} 
            onClick={() => window.history.back()}
            className="h-12 px-8 rounded-xl font-bold border-gray-200 text-gray-500 hover:text-primary hover:border-primary flex items-center gap-2"
          >
            Quay lại
          </Button>
        </div>
      </div>
    </div>
  );
}