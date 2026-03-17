"use client";

import React, { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import Cookies from "js-cookie";
import { Layout, Menu, theme, Button, Avatar, Dropdown } from "antd";
import type { MenuProps } from "antd";
import { useAuthStore } from "@/features/auth/store/auth-store";
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  Settings,
  Bell,
  LogOut,
  Crown,
  Menu as MenuIcon,
} from "lucide-react";
import { Footer } from "react-day-picker";
import Logo from "@/lib/assets/Logo.png";
import Image from "next/image";
import { AiOutlineMessage } from "react-icons/ai";
import { ModalProvider } from "@/common/components/modal-provider";
import { cn } from "@/lib/utils";

const { Header, Content, Sider } = Layout;

type MenuItem = Required<MenuProps>["items"][number];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { user, logout } = useAuthStore();

  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  // 1. Logic Logout
  const handleLogout = () => {
    Cookies.remove("auth_token");
    logout();
    router.push("/");
  };

  // 2. Định nghĩa Menu Items (Merge icon Lucide vào Antd)
  const items: MenuItem[] = [
    {
      key: "/admin/message",
      icon: <AiOutlineMessage size={18} />,
      label: <Link href="/admin/message">Nhắn tin</Link>,
    },
    {
      key: "/admin/dashboard",
      icon: <LayoutDashboard size={18} />,
      label: <Link href="/admin/dashboard">Dashboard</Link>,
    },
    {
      key: "/admin/teams",
      icon: <Crown size={18} />,
      label: <Link href="/admin/teams">Quản Lý Đội</Link>,
    },
    {
      key: "/admin/members",
      icon: <Users size={18} />,
      label: <Link href="/admin/members">Thành Viên</Link>,
    },
    {
      key: "/admin/performances",
      icon: <CalendarDays size={18} />,
      label: <Link href="/admin/performances">Lịch Biểu Diễn</Link>,
    },
    {
      key: "sub-settings",
      icon: <Settings size={18} />,
      label: "Hệ Thống",
      children: [
        {
          key: "/admin/settings",
          label: <Link href="/admin/settings">Cài Đặt</Link>,
        },
      ],
    },
  ];

  // Dropdown menu cho Avatar
  const userMenuItems: MenuProps["items"] = [
    {
      key: "profile",
      label: "Thông tin cá nhân",
    },
    {
      type: "divider",
    },
    {
      key: "logout",
      danger: true,
      label: "Đăng xuất",
      icon: <LogOut size={16} />,
      onClick: handleLogout,
    },
  ];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* SIDEBAR */}
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={(value) => setCollapsed(value)}
        theme="light" // Chuyển sang theme light
        style={{
          backgroundColor: "#ffffff",
          // borderRight: "2px solid #f56a00", // Thêm border primary (màu cam của ông giáo)
        }}
      >
        <div className="flex flex-col items-center justify-center border-b border-gray-100 mb-4 py-2 px-4 transition-all duration-300">
          <div
            className={`flex items-center ${collapsed ? "flex-col" : "flex-row"} gap-3 w-full justify-center`}
          >
            {/* 1. CONTAINER LOGO: Đảm bảo W = H để tròn xoe */}
            <div
              className={`
        relative flex-shrink-0 flex items-center justify-center overflow-hidden rounded-full transition-all duration-300
        ${collapsed ? "w-12 h-12" : "w-16 h-16"} 
      `}
            >
              <Image
                src={Logo}
                alt="LionCMS Logo"
                fill
                className="object-cover object-center p-1"
                priority
              />
            </div>

            {/* 2. TENANT CODE: Chỉ hiện khi không collapsed */}
            {!collapsed && (
              <div className="flex flex-col overflow-hidden">
                <span className="font-black text-[#2E2F3F] text-sm tracking-tighter uppercase truncate leading-none">
                  {user?.tenantName || "Quản trị viên"}
                </span>
              </div>
            )}
          </div>
        </div>

        <Menu
          theme="light" // Menu cũng phải chuyển sang light
          mode="inline"
          selectedKeys={[pathname]}
          items={items}
          className="border-none" // Bỏ border mặc định của antd menu để dùng border của Sider
          style={{ backgroundColor: "transparent" }}
        />
      </Sider>

      <Layout>
        {/* HEADER */}
        <Header
          style={{
            padding: "0 24px",
            background: colorBgContainer,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 1px 4px rgba(0,21,41,.08)",
            zIndex: 1,
          }}
        >
          <div>
            <h2 className="text-lg font-bold text-[#2E2F3F] m-0">
              Chào {user?.fullName || "Admin"}! 👋
            </h2>
          </div>

          <div className="flex items-center gap-6">
            <Button
              type="text"
              icon={<Bell size={20} />}
              className="flex items-center justify-center"
            />

            <Dropdown
              menu={{ items: userMenuItems }}
              placement="bottomRight"
              arrow
            >
              <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-bold m-0 leading-none">
                    {user?.fullName}
                  </p>
                  {/* <p className="text-[10px] text-primary font-bold m-0 italic">{user?.tenantCode}</p> */}
                </div>
                <Avatar
                  style={{
                    backgroundColor: "#f56a00",
                    verticalAlign: "middle",
                  }}
                  size="large"
                >
                  {user?.fullName?.charAt(0).toUpperCase() || "A"}
                </Avatar>
              </div>
            </Dropdown>
          </div>
        </Header>

        {/* CONTENT */}
        <Content className="bg-[#f5f5f5] p-6 overflow-y-auto h-[calc(100vh-64px)]">
          {/* ModalProvider nằm ngoài để không bị ảnh hưởng bởi style của div nội dung */}
          <ModalProvider />

          <div
            className={cn(
              "mx-auto w-full max-w-[1600px] min-h-full",
              "bg-white p-8 rounded-2xl shadow-sm", // Giống p-[1.5rem] và rounded-2xl của Rencity
              "!font-vn", // Giữ font chuẩn của ông giáo
            )}
          >
            {/* Phần Header của nội dung (Title & Nút thêm mới) */}
            {/* Lưu ý: Nếu trang con (children) đã có Header rồi thì ông có thể bỏ phần Flex này */}
            <div className="flex justify-between items-center mb-6">
              <div className="text-xl font-black text-[#2E2F3F] tracking-tight">
                {/* Title này ông có thể truyền từ Page hoặc Store */}
                {/* Ví dụ: Quản lý thành viên */}
              </div>
            </div>

            {/* Nội dung thực tế (Bảng, Form...) */}
            <div className="relative">{children}</div>
          </div>
        </Content>

        {/* <Footer style={{ textAlign: 'center', color: '#94a3b8' }}>
          LionApp CMS ©{new Date().getFullYear()} - Hệ thống quản lý đội lân chuyên nghiệp
        </Footer> */}
      </Layout>
    </Layout>
  );
}
