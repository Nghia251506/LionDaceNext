'use client';

import { UserTable } from '@/features/user/components/user-table';
import { UserSearch } from '@/features/user/components/UserSearch';
import { useAuthStore } from '@/features/auth/store/auth-store';
import { useModalStore } from '@/common/store/use-modal-store';
import { Button, Card } from 'antd';
import { UserPlus } from 'lucide-react';
import { useState } from 'react';

export default function MembersPage() {
  const { user } = useAuthStore();
  const { onOpen } = useModalStore();
  const [keyword, setKeyword] = useState('');

  return (
    <div className="space-y-6">
      {/* 1. Header & Nút Thêm */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-[#2E2F3F] tracking-tight">
            Thành Viên Đoàn
          </h1>
          <p className="text-gray-500 font-medium">
            Quân số hiện tại của <span className="text-primary font-bold">{user?.tenantName}</span>
          </p>
        </div>

        <Button 
          type="primary" 
          size="large" 
          onClick={() => onOpen('addMember')}
          icon={<UserPlus size={20} />}
          className="bg-primary hover:bg-primary/90 flex items-center gap-2 rounded-2xl h-14 px-8 shadow-lg shadow-primary/20 border-none font-bold"
        >
          Thêm thành viên
        </Button>
      </div>

      {/* 2. Thanh Search */}
      <div className="flex justify-start">
        <UserSearch onSearch={(val) => setKeyword(val)} />
      </div>

      {/* 3. Bảng dữ liệu */}
      <Card className="shadow-xl shadow-slate-200/50 border-none rounded-[2rem] overflow-hidden">
        {user?.tenantId ? (
          <UserTable 
            tenantId={user.tenantId} 
            keyword={keyword} // Truyền keyword vào để Table tự filter
          />
        ) : (
          <div className="p-20 text-center animate-pulse text-slate-400 font-bold">
            Đang triệu tập anh em...
          </div>
        )}
      </Card>
    </div>
  );
}