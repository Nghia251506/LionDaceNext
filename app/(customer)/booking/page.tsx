'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Calendar, Clock, MapPin, Users, Phone, Mail } from 'lucide-react';

export default function BookingPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Đặt Show Múa Lân
          </h1>
          <p className="text-gray-600">
            Điền thông tin để đặt lịch biểu diễn cho sự kiện của bạn
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Thông Tin Đặt Show</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="team">Chọn Đội Lân</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn đội lân" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hongphuc">Đội Lân Sư Rồng Hồng Phúc</SelectItem>
                    <SelectItem value="kimlong">Đội Lân Kim Long</SelectItem>
                    <SelectItem value="thienlong">Đội Lân Thiên Long</SelectItem>
                    <SelectItem value="phuongnam">Đội Lân Phương Nam</SelectItem>
                    <SelectItem value="minhchau">Đội Lân Minh Châu</SelectItem>
                    <SelectItem value="baolinh">Đội Lân Bảo Linh</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="event-type">Loại Sự Kiện</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn loại sự kiện" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="opening">Khai Trương</SelectItem>
                    <SelectItem value="birthday">Sinh Nhật</SelectItem>
                    <SelectItem value="wedding">Đám Cưới</SelectItem>
                    <SelectItem value="groundbreaking">Động Thổ</SelectItem>
                    <SelectItem value="tet">Tết Nguyên Đán</SelectItem>
                    <SelectItem value="other">Khác</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="date">
                    <Calendar className="w-4 h-4 inline mr-2" />
                    Ngày Biểu Diễn
                  </Label>
                  <Input type="date" id="date" />
                </div>

                <div>
                  <Label htmlFor="time">
                    <Clock className="w-4 h-4 inline mr-2" />
                    Giờ Biểu Diễn
                  </Label>
                  <Input type="time" id="time" />
                </div>
              </div>

              <div>
                <Label htmlFor="location">
                  <MapPin className="w-4 h-4 inline mr-2" />
                  Địa Điểm
                </Label>
                <Input
                  id="location"
                  placeholder="Nhập địa chỉ sự kiện"
                />
              </div>

              <div>
                <Label htmlFor="guests">
                  <Users className="w-4 h-4 inline mr-2" />
                  Số Lượng Khách
                </Label>
                <Input
                  id="guests"
                  type="number"
                  placeholder="Ước tính số lượng khách"
                />
              </div>
            </div>

            <div className="border-t pt-6 space-y-4">
              <h3 className="font-semibold text-lg">Thông Tin Liên Hệ</h3>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Họ và Tên</Label>
                  <Input id="name" placeholder="Nguyễn Văn A" />
                </div>

                <div>
                  <Label htmlFor="phone">
                    <Phone className="w-4 h-4 inline mr-2" />
                    Số Điện Thoại
                  </Label>
                  <Input id="phone" placeholder="0123 456 789" />
                </div>
              </div>

              <div>
                <Label htmlFor="email">
                  <Mail className="w-4 h-4 inline mr-2" />
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="example@email.com"
                />
              </div>

              <div>
                <Label htmlFor="notes">Ghi Chú</Label>
                <Textarea
                  id="notes"
                  placeholder="Yêu cầu đặc biệt hoặc ghi chú thêm..."
                  rows={4}
                />
              </div>
            </div>

            <div className="bg-red-50 p-4 rounded-lg border border-red-200">
              <h4 className="font-semibold text-red-900 mb-2">
                Lưu Ý Quan Trọng
              </h4>
              <ul className="text-sm text-red-700 space-y-1">
                <li>• Đặt show trước ít nhất 7 ngày để đảm bảo có đội</li>
                <li>• Giá show sẽ được báo sau khi đội xác nhận</li>
                <li>• Đội sẽ liên hệ lại trong vòng 24h</li>
              </ul>
            </div>

            <div className="flex gap-4">
              <Button className="flex-1 bg-red-600 hover:bg-red-700 text-lg py-6">
                Gửi Yêu Cầu Đặt Show
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
