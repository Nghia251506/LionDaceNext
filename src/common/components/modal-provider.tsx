'use client';

import { useModalStore } from "@/common/store/use-modal-store";
import { CustomModal } from "./custom-modal";
import {LoginForm} from "@/features/auth/components/loginForm";
import { RegisterForm } from "@/features/tenant/components/register-form";
import { UserForm } from "@/features/user/components/UserForm";
// import { RegisterForm } from "@/features/auth/components/registerForm";

export const ModalProvider = () => {
  const { isOpen, onClose, type, data } = useModalStore();

  return (
    <>
      {/* Modal Login */}
      <CustomModal
        title="Chào mừng bạn đã trở lại!"
        description="Đăng nhập để quản lý đội lân của mình."
        isOpen={isOpen && type === 'login'}
        onClose={onClose}
      >
        <LoginForm onSuccess={onClose} />
      </CustomModal>

      {/* Modal Register */}
      <CustomModal
        title="Khai sân lập đoàn"
        description="Đưa đoàn lân của bạn vươn tầm chuyên nghiệp."
        isOpen={isOpen && type === 'register'}
        onClose={onClose}
      >
        <RegisterForm onSuccess={onClose} />
      </CustomModal>
      <CustomModal
        title={type === 'addMember' ? "Thêm thành viên mới" : "Cập nhật thông tin"}
        description="Quản lý quân số đoàn lân thật chuẩn bài."
        isOpen={isOpen && (type === 'addMember' || type === 'editMember')}
        onClose={onClose}
        className="sm:max-w-[600px]" // Nới rộng form một chút
      >
        <UserForm 
          onCancel={onClose}
          initialData={type === 'editMember' ? data : null}/>
      </CustomModal>
    </>
  );
};