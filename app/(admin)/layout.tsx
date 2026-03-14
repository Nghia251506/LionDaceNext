import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Crown,
  LayoutDashboard,
  Users,
  CalendarDays,
  Settings,
  Bell,
  LogOut,
  Menu,
} from 'lucide-react';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <aside className="w-64 bg-gray-900 text-white min-h-screen fixed left-0 top-0">
          <div className="p-4 border-b border-gray-800">
            <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-600 to-red-600 rounded-full flex items-center justify-center">
                <Crown className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="font-bold text-lg block">Admin Panel</span>
                <span className="text-xs text-gray-400">Quản Lý Đội Lân</span>
              </div>
            </Link>
          </div>

          <nav className="p-4 space-y-2">
            <Link
              href="/admin/dashboard"
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors"
            >
              <LayoutDashboard className="w-5 h-5" />
              <span>Dashboard</span>
            </Link>

            <Link
              href="/admin/teams"
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors"
            >
              <Crown className="w-5 h-5" />
              <span>Quản Lý Đội</span>
            </Link>

            <Link
              href="/admin/members"
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors"
            >
              <Users className="w-5 h-5" />
              <span>Thành Viên</span>
            </Link>

            <Link
              href="/admin/performances"
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors"
            >
              <CalendarDays className="w-5 h-5" />
              <span>Lịch Biểu Diễn</span>
            </Link>

            <Link
              href="/admin/bookings"
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors"
            >
              <Bell className="w-5 h-5" />
              <span>Yêu Cầu Đặt Show</span>
            </Link>

            <Link
              href="/admin/settings"
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors"
            >
              <Settings className="w-5 h-5" />
              <span>Cài Đặt</span>
            </Link>
          </nav>

          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-800">
            <div className="flex items-center gap-3 px-4 py-3 bg-gray-800 rounded-lg mb-2">
              <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center font-semibold">
                AD
              </div>
              <div className="flex-1">
                <p className="font-medium text-sm">Admin User</p>
                <p className="text-xs text-gray-400">Đội Lân Hồng Phúc</p>
              </div>
            </div>
            <Button variant="outline" className="w-full text-white border-gray-700 hover:bg-gray-800">
              <LogOut className="w-4 h-4 mr-2" />
              Đăng Xuất
            </Button>
          </div>
        </aside>

        <div className="flex-1 ml-64">
          <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
            <div className="px-8 py-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="w-5 h-5" />
                </Button>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">
                    Chào mừng trở lại!
                  </h2>
                  <p className="text-sm text-gray-500">
                    Quản lý đội lân của bạn
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-red-600 rounded-full"></span>
                </Button>
              </div>
            </div>
          </header>

          <main className="p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
