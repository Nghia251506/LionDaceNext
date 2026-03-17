'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface CustomModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string; // Để ông giáo tùy chỉnh độ rộng (max-w-xl, max-w-4xl...)
}

export function CustomModal({
  isOpen,
  onClose,
  title,
  description,
  children,
  className,
}: CustomModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className={cn("bg-white rounded-[2rem] p-8 sm:max-w-[500px]", className)}>
        <DialogHeader>
          {/* Style tiêu đề chuẩn Cam-Đỏ của anh em mình */}
          <DialogTitle className="text-2xl font-black text-[#2E2F3F] border-l-4 border-primary pl-4">
            {title}
          </DialogTitle>
          {description && (
            <DialogDescription className="pt-2 text-slate-500 font-medium italic">
              {description}
            </DialogDescription>
          )}
        </DialogHeader>
        
        {/* Nội dung Form sẽ nằm ở đây */}
        <div className="py-4">
          {children}
        </div>
      </DialogContent>
    </Dialog>
  );
}