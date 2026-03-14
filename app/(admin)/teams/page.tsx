import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Crown, CreditCard as Edit, Trash2, Plus, Users, Star, Calendar } from 'lucide-react';

export default function TeamsPage() {
  const teamInfo = {
    name: 'Đội Lân Sư Rồng Hồng Phúc',
    description: 'Chuyên múa lân sư rồng truyền thống và hiện đại với hơn 15 năm kinh nghiệm',
    specialty: 'Múa trên cột cao',
    founded: '2010',
    rating: 4.8,
    totalShows: 250,
    members: 18,
  };

  const achievements = [
    'Giải Nhất Hội Thi Múa Lân Toàn Quốc 2022',
    'Giải Ba Liên Hoan Múa Rồng TP.HCM 2021',
    'Top 5 Đội Lân Xuất Sắc TP.HCM 2023',
  ];

  const equipment = [
    { name: 'Đầu lân cao cấp', quantity: 5, condition: 'Tốt' },
    { name: 'Trống múa lân', quantity: 3, condition: 'Tốt' },
    { name: 'Cồng chiêng', quantity: 2, condition: 'Khá' },
    { name: 'Trang phục biểu diễn', quantity: 20, condition: 'Tốt' },
    { name: 'Cột múa lân', quantity: 10, condition: 'Tốt' },
  ];

  const prices = [
    {
      type: 'Gói Cơ Bản',
      duration: '1 giờ',
      price: '3.000.000đ',
      includes: ['1 đội lân', '5-6 thành viên', 'Nhạc công'],
    },
    {
      type: 'Gói Tiêu Chuẩn',
      duration: '1.5 giờ',
      price: '5.000.000đ',
      includes: ['2 đội lân', '8-10 thành viên', 'Nhạc công', 'Múa cột'],
    },
    {
      type: 'Gói VIP',
      duration: '2 giờ',
      price: '8.000.000đ',
      includes: ['3 đội lân', '12-15 thành viên', 'Nhạc công', 'Múa cột cao', 'Pháo hoa'],
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Quản Lý Đội Lân
          </h1>
          <p className="text-gray-600">Thông tin và cài đặt đội của bạn</p>
        </div>
        <Button className="bg-orange-600 hover:bg-orange-700">
          <Edit className="w-4 h-4 mr-2" />
          Chỉnh Sửa Thông Tin
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Crown className="w-5 h-5 text-orange-600" />
            Thông Tin Đội
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {teamInfo.name}
              </h3>
              <p className="text-gray-600">{teamInfo.description}</p>
            </div>

            <div className="grid md:grid-cols-4 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-5 h-5 text-blue-600" />
                  <span className="text-sm font-medium text-blue-900">
                    Thành Viên
                  </span>
                </div>
                <p className="text-2xl font-bold text-blue-900">
                  {teamInfo.members}
                </p>
              </div>

              <div className="p-4 bg-green-50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-medium text-green-900">
                    Tổng Show
                  </span>
                </div>
                <p className="text-2xl font-bold text-green-900">
                  {teamInfo.totalShows}
                </p>
              </div>

              <div className="p-4 bg-yellow-50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Star className="w-5 h-5 text-yellow-600" />
                  <span className="text-sm font-medium text-yellow-900">
                    Đánh Giá
                  </span>
                </div>
                <p className="text-2xl font-bold text-yellow-900">
                  {teamInfo.rating}
                </p>
              </div>

              <div className="p-4 bg-orange-50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Crown className="w-5 h-5 text-orange-600" />
                  <span className="text-sm font-medium text-orange-900">
                    Thành Lập
                  </span>
                </div>
                <p className="text-2xl font-bold text-orange-900">
                  {teamInfo.founded}
                </p>
              </div>
            </div>

            <div>
              <Badge className="bg-red-100 text-red-700 hover:bg-red-200">
                {teamInfo.specialty}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Thành Tích</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {achievements.map((achievement, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Star className="w-4 h-4 text-white fill-white" />
                </div>
                <span className="text-gray-700">{achievement}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Trang Thiết Bị</CardTitle>
            <Button size="sm" variant="outline">
              <Plus className="w-4 h-4 mr-2" />
              Thêm Thiết Bị
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">
                    Tên Thiết Bị
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">
                    Số Lượng
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">
                    Tình Trạng
                  </th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">
                    Thao Tác
                  </th>
                </tr>
              </thead>
              <tbody>
                {equipment.map((item, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">{item.name}</td>
                    <td className="py-3 px-4">{item.quantity}</td>
                    <td className="py-3 px-4">
                      <Badge
                        variant="secondary"
                        className={
                          item.condition === 'Tốt'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }
                      >
                        {item.condition}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Button size="sm" variant="ghost">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost">
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Bảng Giá Dịch Vụ</CardTitle>
            <Button size="sm" variant="outline">
              <Edit className="w-4 h-4 mr-2" />
              Cập Nhật Giá
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            {prices.map((price, index) => (
              <div
                key={index}
                className="border-2 border-gray-200 rounded-lg p-6 hover:border-orange-500 transition-colors"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {price.type}
                </h3>
                <p className="text-sm text-gray-600 mb-4">{price.duration}</p>
                <p className="text-3xl font-bold text-orange-600 mb-4">
                  {price.price}
                </p>
                <ul className="space-y-2">
                  {price.includes.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-green-600 text-xs">✓</span>
                      </div>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
