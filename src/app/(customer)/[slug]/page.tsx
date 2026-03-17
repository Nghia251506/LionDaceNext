'use client';

import { useParams } from 'next/navigation';
import { useTenantDetail } from '@/features/tenant/hooks/use-tenant';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Mail, Globe, Calendar, Phone } from 'lucide-react'; // Dùng icon cho xịn

export default function TenantPublicPage() {
  const params = useParams();
  const slug = params.slug as string;

  // Sử dụng Hook TanStack Query bốc data theo slug
  const { data: tenant, isLoading, error } = useTenantDetail(slug);

  // 1. Trạng thái Loading
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-muted-foreground italic">Đang triệu hồi lân sư rồng...</p>
      </div>
    );
  }

  // 2. Trạng thái lỗi hoặc không tìm thấy Tenant (Dựa trên code 4041 của ông giáo)
  if (error || !tenant) {
    return (
      <div className="padding-x-base py-20 text-center">
        <h1 className="title2 text-error mb-4">Ối giời ơi! Không thấy đoàn lân này.</h1>
        <p className="text-muted-foreground">Đường dẫn <code className="bg-gray-100 px-2 py-1 rounded">{slug}</code> không tồn tại.</p>
        <Button className="mt-6 bg-primary" onClick={() => window.location.href = '/teams'}>
          Khám phá đoàn khác
        </Button>
      </div>
    );
  }

  return (
    <div className="pb-20">
      {/* Hero Banner Section */}
      <section className="relative h-[300px] md:h-[400px] bg-slate-900 overflow-hidden">
        {/* Lớp phủ gradient cho chuyên nghiệp */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10" />
        
        {/* Banner ảnh (Sau này ông thêm field banner vào DB nhé) */}
        <img 
          src="https://images.unsplash.com/photo-1590074259301-440939f50f4b?q=80&w=2070&auto=format&fit=crop" 
          alt="Lân sư rồng background"
          className="w-full h-full object-cover opacity-60"
        />

        <div className="absolute bottom-0 left-0 w-full z-20 padding-x-base pb-10">
          <div className="flex flex-col md:flex-row items-end gap-6">
            <div className="w-32 h-32 md:w-40 md:h-40 bg-white rounded-2xl p-2 shadow-2xl border-4 border-white">
              <img 
                src={tenant.logo || 'https://via.placeholder.com/150'} 
                alt={tenant.name} 
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex-1 text-white mb-2">
              <div className="flex items-center gap-3 mb-2">
                <span className="bg-primary text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                  {tenant.planType || 'Professional'}
                </span>
                <span className="text-xs opacity-80 flex items-center gap-1">
                  <MapPin size={14} /> Việt Nam
                </span>
              </div>
              <h1 className="title1 leading-none">{tenant.name}</h1>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <div className="padding-x-base mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cột trái: Thông tin chính */}
        <div className="lg:col-span-2 space-y-8">
          <Card className="border-none shadow-none bg-transparent">
            <CardContent className="p-0">
              <h2 className="title3 border-l-4 border-primary pl-4 mb-4">Giới thiệu đoàn lân</h2>
              <p className="text-text-default leading-relaxed text-lg">
                Chào mừng bạn đến với trang chính thức của <strong>{tenant.name}</strong>. 
                Chúng tôi tự hào là đơn vị cung cấp dịch vụ múa lân sư rồng chuyên nghiệp, 
                đáp ứng mọi nhu cầu khai trương, lễ hội, sự kiện lớn nhỏ với tinh thần nhiệt huyết nhất.
              </p>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="p-6 bg-white rounded-2xl border border-border flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-primary">
                  <Calendar />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-bold">Thành lập</p>
                  <p className="font-semibold">Từ năm 2024</p>
                </div>
             </div>
             <div className="p-6 bg-white rounded-2xl border border-border flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                  <Phone />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-bold">Hỗ trợ nhanh</p>
                  <p className="font-semibold">{tenant.email.split('@')[0]}</p>
                </div>
             </div>
          </div>
        </div>

        {/* Cột phải: Sidebar thông tin liên hệ */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-3xl border border-border shadow-sm sticky top-24">
            <h3 className="title4 mb-6">Thông tin kết nối</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="text-primary" size={18} />
                <span className="truncate">{tenant.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Globe className="text-primary" size={18} />
                <span>{tenant.domain || `${tenant.slug}.recity.vn`}</span>
              </div>
            </div>

            <hr className="my-6 border-dashed" />

            <div className="space-y-3">
              <Button className="w-full bg-primary hover:bg-orange-600 text-white py-6 rounded-xl text-lg font-bold">
                Đặt lịch biểu diễn
              </Button>
              <Button variant="outline" className="w-full py-6 rounded-xl border-primary text-primary hover:bg-primary/5">
                Xem bảng giá dịch vụ
              </Button>
            </div>
            
            <p className="text-[10px] text-center mt-4 text-muted-foreground italic">
              * Quý khách vui lòng đặt lịch trước ít nhất 3 ngày.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}