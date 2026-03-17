'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useLogin } from '@/features/auth/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import Link from 'next/link';
import { Crown } from 'lucide-react';

const loginSchema = z.object({
  username: z.string().min(1, 'Vui lòng nhập tài khoản'),
  password: z.string().min(6, 'Mật khẩu phải từ 6 ký tự'),
});

export default function LoginPage() {
  const { mutate, isPending } = useLogin();
  const form = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });

  const onSubmit = (data: z.infer<typeof loginSchema>) => {
    mutate(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-red-50 p-6">
      <div className="w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl p-10 border border-white">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg rotate-3">
            <Crown className="text-white w-10 h-10" />
          </div>
          <h1 className="title2">Chào ông giáo!</h1>
          <p className="text-muted-foreground text-sm">Đăng nhập để quản lý đội lân của mình</p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tài khoản</FormLabel>
                  <FormControl>
                    <Input placeholder="admin_hunganh" className="rounded-xl p-6" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mật khẩu</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="••••••" className="rounded-xl p-6" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="flex justify-end">
              <Link href="/forgot-password" className="text-xs text-primary hover:underline">
                Quên mật khẩu?
              </Link>
            </div>

            <Button 
              type="submit" 
              className="w-full bg-primary hover:bg-orange-600 text-white py-7 rounded-2xl text-lg font-bold shadow-lg shadow-primary/20"
              disabled={isPending}
            >
              {isPending ? 'Đang kiểm tra...' : 'Vào hệ thống ngay'}
            </Button>
          </form>
        </Form>

        <p className="text-center mt-8 text-sm text-muted-foreground">
          Chưa có đoàn lân?{' '}
          <Link href="/register" className="text-primary font-bold hover:underline">
            Đăng ký khai sân
          </Link>
        </p>
      </div>
    </div>
  );
}