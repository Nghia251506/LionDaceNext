'use client';

import { Button } from 'antd';
import { Settings, RefreshCw, AlertTriangle } from 'lucide-react';
import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log lỗi ra console để anh em mình debug cho dễ
    console.error('API Error:', error);
  }, [error]);

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-slate-50 px-6">
      <div className="relative mb-12">
        {/* Icon bánh răng xoay báo hiệu bảo trì */}
        <div className="relative z-10">
            <Settings size={100} className="text-primary animate-[spin_4s_linear_infinite]" strokeWidth={1.5} />
            <AlertTriangle size={32} className="absolute -bottom-2 -right-2 text-orange-500 bg-white rounded-full p-1 shadow-sm" />
        </div>
        <div className="absolute top-0 left-0 w-full h-full bg-primary/10 blur-3xl rounded-full" />
      </div>

      <div className="text-center max-w-lg">
        <h2 className="text-4xl font-black text-[#2E2F3F] uppercase tracking-tighter">
          Hệ thống đang bảo trì
        </h2>
        <p className="mt-6 text-slate-500 font-medium leading-relaxed">
          Server ứng dụng đang được bảo trì
        </p>

        <div className="mt-12 bg-white p-6 rounded-2xl border border-dashed border-gray-200 inline-block w-full">
            <p className="text-xs font-mono text-gray-400 mb-4 uppercase tracking-widest">Lỗi chi tiết (Dev Only)</p>
            <code className="text-[11px] text-red-400 block bg-red-50/50 p-3 rounded-lg overflow-auto max-h-[100px]">
                {error.message || "Connection refused by server (500)"}
            </code>
        </div>

        <div className="mt-10 flex gap-4 justify-center">
          <Button 
            type="primary" 
            size="large" 
            icon={<RefreshCw size={18} />} 
            onClick={() => reset()}
            className="bg-primary h-14 px-12 rounded-2xl font-bold shadow-xl shadow-primary/20 flex items-center gap-2 active:scale-95 transition-all"
          >
            Thử kết nối lại
          </Button>
        </div>
      </div>
      
      <p className="mt-20 text-slate-300 text-xs font-bold uppercase tracking-[0.2em]">
        © 2026 Lion Dance Management System
      </p>
    </div>
  );
}