'use client';

import { Input } from 'antd';
import { Search } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useDebounce } from '@/common/hooks/use-debounce'; // Nên có hook này để tránh spam API

export const UserSearch = ({ onSearch }: { onSearch: (value: string) => void }) => {
  const [value, setValue] = useState('');
  const debouncedValue = useDebounce(value, 500); // Đợi 500ms sau khi ngừng gõ mới search

  useEffect(() => {
    onSearch(debouncedValue);
  }, [debouncedValue, onSearch]);

  return (
    <Input
      placeholder="Tìm theo tên hoặc email..."
      prefix={<Search size={18} className="text-gray-400 mr-2" />}
      className="max-w-md rounded-xl py-2.5 shadow-sm border-gray-100"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      allowClear
    />
  );
};