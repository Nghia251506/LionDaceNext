'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useLogin } from '@/features/auth/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Crown, Loader2 } from 'lucide-react';
import { useModalStore } from '@/common/store/use-modal-store';

const loginSchema = z.object({
  username: z.string().min(1, 'Vui lòng nhập tài khoản'),
  password: z.string().min(6, 'Mật khẩu phải từ 6 ký tự'),
});

interface LoginFormProps {
  onSuccess?: () => void;
}

export function LoginForm({ onSuccess }: LoginFormProps) {
  const { onOpen } = useModalStore();
  const { mutate, isPending } = useLogin();
  
  const form = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });

  const onSubmit = (data: z.infer<typeof loginSchema>) => {
    // Khi gọi mutate, nếu thành công thì callback onSuccess (đóng modal)
    mutate(data, {
      onSuccess: () => {
        onSuccess?.();
      }
    });
  };

  return (
    <div className="w-full">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg rotate-3">
          <Crown className="text-white w-10 h-10" />
        </div>
        <h2 className="title2 text-[#2E2F3F]">Đăng nhập hệ thống</h2>
        <p className="text-muted-foreground text-sm mt-1">Truy cập quản lý đoàn lân và lịch biểu diễn</p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <FormField
            control={form.control}
            name="username"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-bold text-[#2E2F3F]">Tài khoản</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="Nhập tài khoản quản trị..." 
                    className="rounded-xl p-6 focus-visible:ring-primary/20 border-gray-200" 
                    {...field} 
                  />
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
                <FormLabel className="font-bold text-[#2E2F3F]">Mật khẩu</FormLabel>
                <FormControl>
                  <Input 
                    type="password" 
                    placeholder="••••••" 
                    className="rounded-xl p-6 focus-visible:ring-primary/20 border-gray-200" 
                    {...field} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <div className="flex justify-end">
            <button 
              type="button"
              className="text-xs font-bold text-primary hover:underline underline-offset-4"
            >
              Quên mật khẩu?
            </button>
          </div>

          <Button 
            type="submit" 
            className="w-full bg-primary hover:bg-[#e67e00] text-white py-7 rounded-2xl text-lg font-black shadow-xl shadow-primary/20 transition-all active:scale-[0.98]"
            disabled={isPending}
          >
            {isPending ? (
              <div className="flex items-center gap-2">
                <Loader2 className="animate-spin" size={20} />
                <span>Đang xác thực...</span>
              </div>
            ) : (
              'VÀO HỆ THỐNG'
            )}
          </Button>
        </form>
      </Form>

      <div className="mt-8 pt-6 border-t border-dashed border-gray-200 text-center">
        <p className="text-sm text-muted-foreground font-medium">
          Chưa có tài khoản đoàn lân?{' '}
          <button 
            type="button"
            onClick={() => onOpen('register')}
            className="text-primary font-black hover:underline underline-offset-4"
          >
            Đăng ký khai sân
          </button>
        </p>
      </div>
    </div>
  );
}