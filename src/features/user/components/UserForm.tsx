'use client';

import { Form, Input, Button, Skeleton } from 'antd';
import { useUser } from '../hooks/use-user';
import { useEffect } from 'react';
import { UserCreateRequest, UserUpdateRequest } from '../types';

interface UserFormProps {
  onCancel: () => void;
  initialData?: any; // Chỉ cần truyền { id: ... } từ Table vào đây là đủ
}

export const UserForm = ({ onCancel, initialData }: UserFormProps) => {
  const { useCreateUser, useUpdateProfile, useUserDetail } = useUser();
  const [form] = Form.useForm();
  
  const isEdit = !!initialData?.id;

  // 1. Kích hoạt lấy chi tiết nếu là mode Sửa
  const { data: detailData, isLoading: isFetching } = useUserDetail(initialData?.id);

  const { mutate: createUser, isPending: isCreating } = useCreateUser();
  const { mutate: updateProfile, isPending: isUpdating } = useUpdateProfile();

  // 2. Đồng bộ dữ liệu vào Form
  useEffect(() => {
    if (isEdit && detailData) {
      // Khi có data chi tiết từ API về thì mới fill vào form
      form.setFieldsValue(detailData);
    } else if (!isEdit) {
      // Mode thêm mới thì dọn dẹp form
      form.resetFields();
    }
  }, [detailData, isEdit, form]);

  const onFinish = (values: any) => {
    if (isEdit) {
      const updateData: UserUpdateRequest = {
        ...values,
        id: initialData.id,
        // Ưu tiên lấy avatar mới nhập, không thì lấy cái cũ từ detailData
        avatar: values.avatar || detailData?.avatar 
      };
      updateProfile(updateData, { onSuccess: () => onCancel() });
    } else {
      const createData: UserCreateRequest = values;
      createUser(createData, {
        onSuccess: () => {
          form.resetFields();
          onCancel();
        }
      });
    }
  };

  // 3. Hiệu ứng chờ khi đang fetch detail
  if (isEdit && isFetching) {
    return (
      <div className="space-y-6 p-4">
        <div className="grid grid-cols-2 gap-4">
          <Skeleton.Input active block size="large" />
          <Skeleton.Input active block size="large" />
        </div>
        <Skeleton.Input active block size="large" />
        <Skeleton.Input active block size="large" />
        <div className="flex justify-end gap-3 mt-6">
          <Skeleton.Button active size="large" className="w-24" />
          <Skeleton.Button active size="large" className="w-32" />
        </div>
      </div>
    );
  }

  return (
    <Form 
      form={form} 
      layout="vertical" 
      onFinish={onFinish} 
      className="space-y-4 animate-in fade-in duration-500"
    >
      {/* Group: Thông tin cơ bản */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Form.Item
          name="fullName"
          label={<span className="font-bold text-gray-600 uppercase text-[11px] tracking-wider">Họ và tên</span>}
          rules={[{ required: true, message: 'Vui lòng nhập họ tên!' }]}
        >
          <Input placeholder="Nguyễn Văn A" className="rounded-xl py-3 bg-gray-50/50 border-gray-100 focus:bg-white transition-all" />
        </Form.Item>

        <Form.Item
          name="phone"
          label={<span className="font-bold text-gray-600 uppercase text-[11px] tracking-wider">Số điện thoại</span>}
          rules={[{ required: true, message: 'Vui lòng nhập SĐT!' }]}
        >
          <Input placeholder="0901234567" className="rounded-xl py-3 bg-gray-50/50 border-gray-100 focus:bg-white transition-all" />
        </Form.Item>
      </div>

      <Form.Item
        name="email"
        label={<span className="font-bold text-gray-600 uppercase text-[11px] tracking-wider">Email liên hệ</span>}
        rules={[{ required: true, type: 'email', message: 'Email không hợp lệ!' }]}
      >
        <Input placeholder="lion@example.com" className="rounded-xl py-3 bg-gray-50/50 border-gray-100 focus:bg-white transition-all" />
      </Form.Item>

      {/* Trường Avatar (Chỉ hiện khi Sửa) */}
      {isEdit && (
        <Form.Item
          name="avatar"
          label={<span className="font-bold text-gray-600 uppercase text-[11px] tracking-wider">Link ảnh đại diện</span>}
        >
          <Input placeholder="https://image-url.com/avatar.jpg" className="rounded-xl py-3 bg-gray-50/50 border-gray-100 focus:bg-white transition-all" />
        </Form.Item>
      )}

      {/* Group: Tài khoản (Chỉ hiện khi Thêm mới) */}
      {!isEdit && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-dashed border-gray-200 pt-6 mt-6">
          <Form.Item
            name="username"
            label={<span className="font-bold text-primary uppercase text-[11px] tracking-wider">Tên đăng nhập</span>}
            rules={[{ required: true, message: 'Cần có username!' }]}
          >
            <Input placeholder="lan_su_rong_01" className="rounded-xl py-3 border-primary/20 bg-primary/[0.02]" />
          </Form.Item>
          
          <Form.Item
            name="password"
            label={<span className="font-bold text-primary uppercase text-[11px] tracking-wider">Mật khẩu</span>}
            rules={[{ required: true, min: 6, message: 'Mật khẩu tối thiểu 6 ký tự!' }]}
          >
            <Input.Password placeholder="******" className="rounded-xl py-3 border-primary/20 bg-primary/[0.02]" />
          </Form.Item>
        </div>
      )}

      {/* Nút hành động */}
      <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-50">
        <Button 
          onClick={onCancel} 
          className="rounded-xl px-8 h-12 font-bold text-gray-400 border-none hover:bg-gray-100 transition-all"
        >
          Hủy
        </Button>
        <Button 
          type="primary" 
          htmlType="submit" 
          loading={isCreating || isUpdating}
          className="bg-primary hover:bg-primary/90 rounded-xl px-12 h-12 font-bold shadow-lg shadow-primary/20 active:scale-95 transition-all"
        >
          {isEdit ? 'Lưu cập nhật' : 'Khai sân lập đoàn'}
        </Button>
      </div>
    </Form>
  );
};