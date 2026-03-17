'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerTenantSchema, RegisterTenantInput } from '../validations/register-schema';
import { useRegisterTenant } from '../hooks/use-tenant';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';

interface RegisterFormProps{
  onSuccess?: () => void;
}

export function RegisterForm({ onSuccess }: RegisterFormProps) {
  const { mutate, isPending } = useRegisterTenant();

  const form = useForm<RegisterTenantInput>({
    resolver: zodResolver(registerTenantSchema),
    defaultValues: { name: '', email: '', phone: '', slug: '' },
  });

  const onSubmit = (data: RegisterTenantInput) => {
    mutate(data, {
      onSuccess: () => {
        form.reset();
        onSuccess?.();
      }, // Thành công thì reset form cho sạch
    });
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-lg border border-border">
      <h2 className="title3 text-primary mb-6 text-center">Đăng Ký Đoàn Lân Mới</h2>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tên Đoàn Lân</FormLabel>
                <FormControl><Input placeholder="Hùng Anh Đường..." {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="slug"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Đường dẫn (Slug)</FormLabel>
                <FormControl><Input placeholder="hung-anh-duong" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl><Input type="email" placeholder="ceo@hunganh.com" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Số điện thoại</FormLabel>
                    <FormControl><Input placeholder="0987xxxxxx" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
          </div>
          <Button 
            type="submit" 
            className="w-full bg-primary hover:bg-orange-600 text-white font-semibold"
            disabled={isPending}
          >
            {isPending ? 'Đang xử lý...' : 'Khai sân ngay'}
          </Button>
        </form>
      </Form>
    </div>
  );
}