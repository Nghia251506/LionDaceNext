import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Crown, Chrome as Home, CalendarDays, Phone } from 'lucide-react';

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-orange-600 rounded-full flex items-center justify-center">
                <Crown className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-xl text-gray-900">
                Đội Lân
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link
                href="/customer/teams"
                className="flex items-center gap-2 text-gray-600 hover:text-red-600 transition-colors"
              >
                <Home className="w-4 h-4" />
                Các Đội Lân
              </Link>
              <Link
                href="/customer/schedule"
                className="flex items-center gap-2 text-gray-600 hover:text-red-600 transition-colors"
              >
                <CalendarDays className="w-4 h-4" />
                Lịch Biểu Diễn
              </Link>
              <Link
                href="/customer/booking"
                className="flex items-center gap-2 text-gray-600 hover:text-red-600 transition-colors"
              >
                <Phone className="w-4 h-4" />
                Đặt Show
              </Link>
            </nav>

            <Button className="bg-red-600 hover:bg-red-700">
              Liên Hệ
            </Button>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="bg-gray-900 text-white mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-orange-600 rounded-full flex items-center justify-center">
                  <Crown className="w-6 h-6 text-white" />
                </div>
                <span className="font-bold text-xl">Đội Lân</span>
              </div>
              <p className="text-gray-400">
                Nền tảng quản lý và đặt show các đội lân chuyên nghiệp tại Việt Nam.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-4">Liên Kết</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/customer/teams" className="hover:text-white transition-colors">
                    Các Đội Lân
                  </Link>
                </li>
                <li>
                  <Link href="/customer/schedule" className="hover:text-white transition-colors">
                    Lịch Biểu Diễn
                  </Link>
                </li>
                <li>
                  <Link href="/customer/booking" className="hover:text-white transition-colors">
                    Đặt Show
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-4">Liên Hệ</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Email: info@doilan.vn</li>
                <li>Hotline: 0123 456 789</li>
                <li>Địa chỉ: TP. Hồ Chí Minh</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Hệ Thống Quản Lý Đội Lân. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
