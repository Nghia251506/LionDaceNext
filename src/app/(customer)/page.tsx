"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Search,
  MapPin,
  ShieldCheck,
  MessageCircle,
  LayoutDashboard,
  Star,
  ArrowRight,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* 1. HERO SECTION - Fix Chữ Dọc & Màu Cam Chủ Đạo */}
      <section className="relative h-[550px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[#2E2F3F]">
          <img
            src="https://images.unsplash.com/photo-1590074259301-440939f50f4b?q=80&w=2070"
            className="w-full h-full object-cover opacity-50"
            alt="Lion Dance Hero"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-black/30" />
        </div>

        <div className="relative z-10 padding-x-base text-center text-white w-full max-w-none mx-auto flex flex-col items-center">
          {/* Thêm max-w-[900px] để tiêu đề có không gian thở */}
          <h1 className="text-5xl md:text-7xl font-black mb-8 drop-shadow-2xl leading-tight tracking-tight text-white max-w-[900px]">
            Tìm Đội Lân Chuyên Nghiệp <br className="hidden md:block" />
            Cho Sự Kiện Của Bạn
          </h1>

          {/* Search Bar - Thêm flex-nowrap cho md để icon và text không bị nhảy dòng */}
          <div className="bg-white p-2 md:p-3 rounded-2xl md:rounded-full shadow-2xl flex flex-col md:flex-row items-center gap-2 w-full max-w-4xl mx-auto">
            <div className="flex-1 flex items-center gap-3 px-6 w-full border-b md:border-b-0 md:border-r border-gray-100 py-2">
              <Search className="text-primary shrink-0" size={20} />
              <Input
                placeholder="Tên đoàn hoặc khu vực..."
                className="border-none focus-visible:ring-0 text-[#2E2F3F] placeholder:text-gray-400 w-full text-base md:text-lg h-auto p-0"
              />
            </div>
            <div className="flex items-center gap-2 px-6 w-full md:w-auto py-2 shrink-0">
              <MapPin className="text-secondary" size={20} />
              <span className="text-gray-600 font-bold whitespace-nowrap inline-block">
                Toàn quốc
              </span>
            </div>
            <Link href="/teams" className="w-full md:w-auto shrink-0">
              <Button className="w-full md:w-auto bg-primary hover:bg-[#e67e00] text-white rounded-full px-8 py-5 text-lg font-black shadow-lg shadow-primary/20">
                TÌM KIẾM
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. GIÁ TRỊ CỐT LÕI (Dùng Cam & Đỏ) */}
      <section className="padding-x-base py-24 bg-[#f7f7f7]">
        <div className="grid md:grid-cols-2 gap-10">
          {/* Customer - Màu Cam (Primary) */}
          <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-transparent hover:border-primary/30 transition-all group">
            <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mb-8 text-primary group-hover:scale-110 transition-transform">
              <MessageCircle size={32} />
            </div>
            <h2 className="text-3xl font-black mb-4 text-[#2E2F3F]">
              Dành cho Khách hàng
            </h2>
            <ul className="space-y-4 mb-10 text-gray-600 font-bold">
              <li className="flex items-center gap-3">
                <span className="text-primary">✓</span> Tìm kiếm đội lân theo
                khu vực
              </li>
              <li className="flex items-center gap-3">
                <span className="text-primary">✓</span> Chat trực tiếp với chủ
                đoàn lân
              </li>
              <li className="flex items-center gap-3">
                <span className="text-primary">✓</span> Đặt lịch múa lân online
              </li>
            </ul>
            <Link href="/teams">
              <Button
                variant="outline"
                className="rounded-xl border-2 border-primary text-primary font-bold px-8 py-6 hover:bg-primary hover:text-white transition-all"
              >
                Khám phá ngay <ArrowRight size={18} className="ml-2" />
              </Button>
            </Link>
          </div>

          {/* CRM - Màu Đỏ (Secondary) */}
          <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-transparent hover:border-secondary/30 transition-all group">
            <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mb-8 text-secondary group-hover:scale-110 transition-transform">
              <LayoutDashboard size={32} />
            </div>
            <h2 className="text-3xl font-black mb-4 text-[#2E2F3F]">
              Dành cho Chủ đoàn
            </h2>
            <ul className="space-y-4 mb-10 text-gray-600 font-bold">
              <li className="flex items-center gap-3">
                <span className="text-secondary">✓</span> Quản lý lịch diễn tập
                trung
              </li>
              <li className="flex items-center gap-3">
                <span className="text-secondary">✓</span> CRM quản lý yêu cầu
                đặt show
              </li>
              <li className="flex items-center gap-3">
                <span className="text-secondary">✓</span> Tự động hóa thù lao
                anh em
              </li>
            </ul>
            <Link href="/register">
              <Button
                variant="outline"
                className="rounded-xl border-2 border-secondary text-secondary font-bold px-8 py-6 hover:bg-secondary hover:text-white transition-all"
              >
                Đăng ký quản lý <ArrowRight size={18} className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. ĐỘI LÂN TIÊU BIỂU */}
      <section className="padding-x-base py-24">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-black text-[#2E2F3F]">
              Đoàn lân tiêu biểu
            </h2>
            <p className="text-lg text-slate-500 mt-2 font-medium italic">
              Uy tín đã được ReCity kiểm chứng
            </p>
          </div>
          <Link
            href="/teams"
            className="text-primary font-black hover:underline underline-offset-8"
          >
            Xem tất cả
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative aspect-[3/4] rounded-[2.5rem] overflow-hidden mb-6 shadow-xl shadow-gray-200">
                <img
                  src={`https://images.unsplash.com/photo-1542332213-31f87348057f?q=80&w=400&auto=format&fit=crop`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  alt="Team"
                />
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur px-3 py-1.5 rounded-xl text-[10px] font-black flex items-center gap-1.5 shadow-sm text-green-600">
                  <ShieldCheck size={14} /> XÁC THỰC
                </div>
              </div>
              <h3 className="font-black text-xl group-hover:text-primary transition-colors text-[#2E2F3F]">
                Hùng Anh Đường - Đội {i}
              </h3>
              <div className="flex items-center gap-1.5 text-sm text-slate-500 mt-2 font-bold uppercase">
                <MapPin size={16} className="text-primary" /> Quận 5, TP.HCM
              </div>
              <div className="flex items-center justify-between mt-4">
                <span className="text-primary font-black text-xl italic">
                  Từ 2.000.000đ
                </span>
                <div className="flex items-center gap-1.5 bg-yellow-50 px-2 py-1 rounded-lg">
                  <Star className="text-yellow-400 fill-yellow-400" size={16} />
                  <span className="text-sm font-black text-yellow-700">
                    4.9
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
