import { create } from 'zustand';

// Định nghĩa các loại modal trong hệ thống của ông giáo
export type ModalType = 'login' | 'register' | 'addMember' | 'editMember' | null;

interface ModalStore {
  type: ModalType;
  data: any;
  isOpen: boolean;
  onOpen: (type: ModalType, data?: any) => void;
  onClose: () => void;
}

export const useModalStore = create<ModalStore>((set) => ({
  type: null,
  data: null,
  isOpen: false,
  onOpen: (type, data = null) => set({ isOpen: true, type, data }), // Lưu data vào store
  onClose: () => set({ isOpen: false, type: null, data: null }),
}));