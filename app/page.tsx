import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Crown, Users } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="w-24 h-24 bg-gradient-to-br from-red-600 to-orange-600 rounded-full flex items-center justify-center shadow-2xl">
              <Crown className="w-14 h-14 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Hệ Thống Quản Lý Đội Lân
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Nền tảng quản lý chuyên nghiệp cho các đội lân sư rồng
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-red-100 hover:border-red-300 transition-all hover:shadow-2xl">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-6">
              <Users className="w-8 h-8 text-red-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Dành cho Khách Hàng
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Khám phá các đội lân chuyên nghiệp, xem lịch biểu diễn và đặt show cho sự kiện của bạn.
            </p>
            <Link href="/customer/teams">
              <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                Xem Các Đội Lân
              </Button>
            </Link>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-orange-100 hover:border-orange-300 transition-all hover:shadow-2xl">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6">
              <Crown className="w-8 h-8 text-orange-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Dành cho Quản Trị Viên
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Quản lý đội lân của bạn, thành viên, lịch biểu diễn và các hoạt động khác.
            </p>
            <Link href="/admin/dashboard">
              <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white">
                Đăng Nhập Quản Trị
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-md">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-600">
              Hệ thống hoạt động 24/7
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
