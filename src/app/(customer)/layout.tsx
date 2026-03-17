"use client";

import Link from "next/link";
import { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { useModalStore } from "@/common/store/use-modal-store";
import { ModalProvider } from "@/common/components/modal-provider";
import { useAuthStore } from "@/features/auth/store/auth-store";
import { Dropdown, Avatar, Space } from "antd";
import type { MenuProps } from "antd";
import {
  LogOut,
  LayoutDashboard,
  User,
  ChevronDown,
  Download,
  MessageSquare,
} from "lucide-react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { usePathname } from "next/navigation";

export default function CustomerLayout({ children }: { children: ReactNode }) {
  const { onOpen } = useModalStore();
  const { user, logout, isAuthenticated } = useAuthStore();
  const router = useRouter();

  // Check xem có token thực sự không (phòng trường hợp Store chưa kịp sync)
  const hasToken = !!Cookies.get("auth_token");

  const handleLogout = () => {
    Cookies.remove("auth_token");
    logout();
    router.push("/");
  };

  // 1. Cấu hình Dropdown Menu dựa trên Role
  const menuItems: MenuProps["items"] = [
    // Nếu là ADMIN hoặc TN_MEMBER thì hiện Quản trị
    ...(user?.roleName && ["ADMIN", "TN_MEMBER"].includes(user.roleName)
      ? [
          {
            key: "admin",
            label: <Link href="/admin/dashboard">Quản trị sự kiện</Link>,
            icon: <LayoutDashboard size={14} />,
          },
        ]
      : [
          {
            key: "profile",
            label: <Link href="/profile">Hồ sơ cá nhân</Link>,
            icon: <User size={14} />,
          },
        ]),
    {
      type: "divider",
    },
    {
      key: "logout",
      danger: true,
      label: "Đăng xuất",
      icon: <LogOut size={14} />,
      onClick: handleLogout,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f7f7]">
      <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
        {/* Thay padding-x-base bằng max-width rộng hơn (1600px) */}
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 h-24 flex items-center justify-between transition-all">
          {/* 1. LOGO & TÊN WEB - Tăng size logo một chút cho oai */}
          <div className="flex items-center gap-14">
            {" "}
            {/* Tăng gap từ 10 lên 14 */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20 group-hover:rotate-12 transition-transform">
                <span className="text-white font-black text-2xl">R</span>
              </div>
              <div className="hidden xl:block">
                {" "}
                {/* Chỉ ẩn trên màn hình quá bé */}
                <span className="text-2xl font-black text-[#2E2F3F] block leading-none tracking-tight">
                  Event
                </span>
                <span className="text-[11px] text-primary font-bold uppercase tracking-[0.2em]">
                  Platform 4.0
                </span>
              </div>
            </Link>
            {/* 2. NAVIGATION CENTER - Nới rộng khoảng cách chữ */}
            <nav className="hidden lg:flex items-center gap-4">
              {" "}
              {/* Giảm gap xuống một chút vì NavItem giờ có padding */}
              <NavItem href="/" label="Trang chủ" />
              <NavItem href="/teams/nearby" label="Tìm đội lân gần đây" />
              <NavItem href="/rewards" label="Giới thiệu & Nhận thưởng" />
              {/* NHẮN TIN - Giữ nguyên logic cũ của ông giáo */}
              {isAuthenticated && hasToken && (
                <Link
                  href="/messages"
                  className="flex items-center gap-2 text-[15px] font-bold text-[#2E2F3F] hover:text-primary transition-all py-2.5 px-4 rounded-xl hover:bg-primary/5 border border-transparent hover:border-primary/10"
                >
                  <MessageSquare size={18} className="text-primary" />
                  Nhắn tin
                </Link>
              )}
            </nav>
          </div>

          {/* 3. AUTH & CTA */}
          <div className="flex items-center gap-6">
            {" "}
            {/* Tăng gap giữa các cụm nút */}
            {isAuthenticated && hasToken && user ? (
              <Dropdown
                menu={{ items: menuItems }}
                placement="bottomRight"
                arrow
              >
                <div className="flex items-center gap-3 px-4 py-2 rounded-2xl hover:bg-gray-50 cursor-pointer transition-all border border-gray-100 shadow-sm">
                  <Avatar
                    src={user.avatar}
                    size={48}
                    className="border-2 border-primary/10 shadow-inner"
                  >
                    {user.fullName?.charAt(0).toUpperCase()}
                  </Avatar>
                  <div className="hidden xl:block text-left">
                    <p className="text-[15px] font-black text-[#2E2F3F] m-0 leading-tight">
                      {user.fullName}
                    </p>
                    <p className="text-[10px] text-primary font-bold uppercase m-0 tracking-wider">
                      {user.tenantName || "Thành viên"}
                    </p>
                  </div>
                  <ChevronDown size={16} className="text-gray-400 ml-1" />
                </div>
              </Dropdown>
            ) : (
              <div className="flex items-center gap-4 mr-2">
                <button
                  onClick={() => onOpen("login")}
                  className="px-5 py-2 text-[15px] font-bold text-[#2E2F3F] hover:text-primary transition-colors"
                >
                  Đăng nhập
                </button>
                <div className="w-[1px] h-6 bg-gray-200"></div>{" "}
                {/* Thanh dọc nhìn sang hơn dấu | */}
                <button
                  onClick={() => onOpen("register")}
                  className="px-5 py-2 text-[15px] font-bold text-[#2E2F3F] hover:text-primary transition-colors"
                >
                  Đăng ký
                </button>
              </div>
            )}
            {/* 4. NÚT TẢI APP - Làm to và hầm hố hơn */}
            <Button className="hidden md:flex bg-primary hover:bg-primary/90 text-white rounded-2xl px-8 py-7 text-base font-black shadow-xl shadow-primary/25 items-center gap-3 active:scale-95 transition-all">
              <Download size={20} />
              Tải App Ngay
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <ModalProvider />
        {children}
      </main>

      <footer className="bg-white border-t border-border py-12 mt-auto">
        {/* Footer giữ nguyên */}
      </footer>
    </div>
  );
}

function NavItem({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  // Check active: Nếu là trang chủ thì so sánh bằng, các trang khác dùng startsWith cho chắc
  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Link
      href={href}
      className={`
        text-[15px] font-bold transition-all duration-300 py-2.5 px-5 rounded-xl relative
        ${isActive 
          ? "text-primary bg-primary/10 shadow-sm" // Khi active: Chữ đỏ, nền đỏ mờ
          : "text-[#2E2F3F] hover:text-primary hover:bg-gray-50" // Khi thường
        }
      `}
    >
      {label}
      {/* Thanh line nhỏ dưới chân cho thêm phần tinh tế */}
      {isActive && (
        <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-primary rounded-full"></span>
      )}
    </Link>
  );
}
