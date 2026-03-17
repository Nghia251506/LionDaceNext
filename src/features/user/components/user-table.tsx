"use client";

import { Table, Tag, Switch, Button, Space, Tooltip, Avatar, Skeleton } from "antd";
import { useUser } from "../hooks/use-user";
import { Edit2, Eye, Phone, X, Mail, ShieldCheck, Calendar } from "lucide-react";
import { useState } from "react";
import { useModalStore } from "@/common/store/use-modal-store";
import { cn } from "@/lib/utils";

export const UserTable = ({ tenantId, keyword }: { tenantId: number; keyword?: string }) => {
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null); // State quản lý ID được chọn

  const { useUsersByTenant, useSearchUsers, useChangeStatus } = useUser();
  const { onOpen } = useModalStore();

  const usersQuery = keyword
    ? useSearchUsers(tenantId, keyword)
    : useUsersByTenant(tenantId, page, pageSize);

  const { data, isLoading } = usersQuery;
  const { mutate: toggleStatus, isPending: isUpdating } = useChangeStatus();

  const columns = [
    {
      title: "Họ và tên",
      dataIndex: "fullName",
      key: "fullName",
      width: 220,
      render: (text: string, record: any) => (
        <div className="flex flex-col">
          <span className="font-bold text-[#2E2F3F] text-[14px]">{text}</span>
          <span className="text-[10px] text-gray-400 font-medium">{record.email}</span>
        </div>
      ),
    },
    // Thu gọn các cột khi đang xem chi tiết (Optional: Ông giáo có thể ẩn bớt cột nếu hẹp quá)
    ...(!selectedUserId ? [
      {
        title: "Liên hệ",
        dataIndex: "phone",
        key: "phone",
        width: 150,
        render: (phone: string) => <span className="text-[13px] font-semibold text-slate-600">{phone || "---"}</span>,
      },
      {
        title: "Vai trò",
        dataIndex: "roleName",
        key: "roleName",
        width: 120,
        render: (role: string) => (
          <Tag color={role?.toUpperCase() === "ADMIN" ? "red" : "blue"} className="rounded-full px-3 font-bold uppercase text-[9px] border-none">
            {role || "Thành viên"}
          </Tag>
        ),
      },
    ] : []),
    {
      title: "Trạng thái",
      dataIndex: "isActive",
      key: "isActive",
      width: 100,
      align: "center" as const,
      render: (isActive: boolean, record: any) => (
        <Switch 
          size="small"
          checked={isActive} 
          loading={isUpdating}
          onChange={(checked) => toggleStatus({ userId: record.id, status: checked })}
        />
      ),
    },
    {
      title: "Thao tác",
      key: "action",
      width: 80,
      fixed: "right" as const,
      align: "center" as const,
      render: (_: any, record: any) => (
        <Button 
          icon={<Edit2 size={14} />} 
          type="text" 
          className="text-slate-400 hover:text-primary"
          onClick={(e) => {
            e.stopPropagation(); // Chặn click dòng khi bấm nút sửa
            onOpen("editMember", record);
          }}
        />
      ),
    },
  ];

  return (
    <div className="flex gap-4 w-full min-h-[500px] transition-all duration-500 ease-in-out">
      {/* PHẦN 1: BẢNG DANH SÁCH (Co giãn) */}
      <div className={cn("transition-all duration-500", selectedUserId ? "w-1/2" : "w-full")}>
        <Table
          dataSource={data?.content}
          columns={columns}
          loading={isLoading}
          rowKey="id"
          size="middle"
          className="custom-table cursor-pointer"
          // LOGIC CLICK DÒNG
          onRow={(record) => ({
            onClick: () => setSelectedUserId(record.id === selectedUserId ? null : record.id),
          })}
          // Style cho dòng được chọn
          rowClassName={(record) => cn(
            "transition-colors",
            record.id === selectedUserId ? "bg-primary/5 border-l-4 border-l-primary" : ""
          )}
          pagination={{
            total: data?.totalElements,
            pageSize: data?.size || pageSize,
            current: (data?.number || 0) + 1,
            onChange: (p, s) => { setPage(p - 1); setPageSize(s); },
            showSizeChanger: !selectedUserId, // Ẩn bớt khi thu hẹp
            className: "py-4 px-6",
          }}
        />
      </div>

      {/* PHẦN 2: PANEL THÔNG TIN CHI TIẾT (Hiện ra khi có ID) */}
      {selectedUserId && (
        <div className="w-1/2 bg-white border border-gray-100 rounded-2xl shadow-sm p-6 animate-in slide-in-from-right duration-500 overflow-y-auto">
          <UserDetailPanel 
            userId={selectedUserId} 
            onClose={() => setSelectedUserId(null)} 
          />
        </div>
      )}
    </div>
  );
};

// --- SUB-COMPONENT: PANEL CHI TIẾT ---
const UserDetailPanel = ({ userId, onClose }: { userId: number; onClose: () => void }) => {
  const { useUserDetail } = useUser();
  const { data: user, isLoading } = useUserDetail(userId);

  if (isLoading) return <Skeleton active paragraph={{ rows: 8 }} />;

  return (
    <div className="relative h-full flex flex-col">
      <Button 
        icon={<X size={18} />} 
        type="text" 
        className="absolute top-0 right-0 text-gray-400 hover:text-red-500"
        onClick={onClose}
      />
      
      {/* Header Panel */}
      <div className="flex flex-col items-center mb-8">
        <Avatar size={100} src={user?.avatar} className="border-4 border-primary/10 mb-4 shadow-lg">
          {user?.fullName?.charAt(0).toUpperCase()}
        </Avatar>
        <h3 className="text-xl font-black text-[#2E2F3F] m-0">{user?.fullName}</h3>
        <Tag color="red" className="mt-2 rounded-full px-4 font-bold uppercase text-[10px]">
          {user?.roleName || "Thành viên"}
        </Tag>
      </div>

      {/* Info List */}
      <div className="space-y-6">
        <DetailItem icon={<Mail size={16} />} label="Email" value={user?.email} />
        <DetailItem icon={<Phone size={16} />} label="Số điện thoại" value={user?.phone || "Chưa có"} />
        <DetailItem icon={<ShieldCheck size={16} />} label="Username" value={user?.username} />
        <DetailItem icon={<Calendar size={16} />} label="Thâm niên" value={`${user?.seniority || 0} năm`} />
      </div>

      <div className="mt-auto pt-6 border-t border-gray-50 flex gap-2">
        <Button block className="rounded-xl h-10 font-bold border-gray-200">Gửi tin nhắn</Button>
        <Button block type="primary" className="bg-primary rounded-xl h-10 font-bold">Lịch sử diễn</Button>
      </div>
    </div>
  );
};

const DetailItem = ({ icon, label, value }: { icon: any; label: string; value: any }) => (
  <div className="flex items-center gap-4 group">
    <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-slate-400 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
      {icon}
    </div>
    <div>
      <p className="text-[11px] font-bold text-gray-400 uppercase m-0 leading-none mb-1">{label}</p>
      <p className="text-[14px] font-bold text-[#2E2F3F] m-0">{value}</p>
    </div>
  </div>
);