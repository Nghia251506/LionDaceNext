import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Users, Plus, Search, CreditCard as Edit, Trash2, Phone, Mail, Award } from 'lucide-react';

export default function MembersPage() {
  const members = [
    {
      id: 1,
      name: 'Nguyễn Văn An',
      role: 'Đầu Lân',
      phone: '0123 456 789',
      email: 'an.nguyen@email.com',
      joinDate: '2020-01-15',
      status: 'active',
      experience: '4 năm',
      avatar: 'NA',
    },
    {
      id: 2,
      name: 'Trần Minh Bình',
      role: 'Đuôi Lân',
      phone: '0123 456 790',
      email: 'binh.tran@email.com',
      joinDate: '2020-03-20',
      status: 'active',
      experience: '4 năm',
      avatar: 'TB',
    },
    {
      id: 3,
      name: 'Lê Hoàng Châu',
      role: 'Nhạc Công',
      phone: '0123 456 791',
      email: 'chau.le@email.com',
      joinDate: '2021-05-10',
      status: 'active',
      experience: '3 năm',
      avatar: 'LC',
    },
    {
      id: 4,
      name: 'Phạm Thị Dung',
      role: 'Đầu Lân',
      phone: '0123 456 792',
      email: 'dung.pham@email.com',
      joinDate: '2021-08-15',
      status: 'active',
      experience: '3 năm',
      avatar: 'PD',
    },
    {
      id: 5,
      name: 'Võ Minh Em',
      role: 'Trợ Lý',
      phone: '0123 456 793',
      email: 'em.vo@email.com',
      joinDate: '2022-01-20',
      status: 'active',
      experience: '2 năm',
      avatar: 'VE',
    },
    {
      id: 6,
      name: 'Đỗ Văn Phong',
      role: 'Đầu Lân',
      phone: '0123 456 794',
      email: 'phong.do@email.com',
      joinDate: '2022-06-10',
      status: 'active',
      experience: '2 năm',
      avatar: 'DP',
    },
    {
      id: 7,
      name: 'Bùi Thị Giang',
      role: 'Nhạc Công',
      phone: '0123 456 795',
      email: 'giang.bui@email.com',
      joinDate: '2023-02-15',
      status: 'active',
      experience: '1 năm',
      avatar: 'BG',
    },
    {
      id: 8,
      name: 'Hoàng Văn Hùng',
      role: 'Đuôi Lân',
      phone: '0123 456 796',
      email: 'hung.hoang@email.com',
      joinDate: '2023-05-20',
      status: 'inactive',
      experience: '1 năm',
      avatar: 'HH',
    },
  ];

  const roleColors: Record<string, string> = {
    'Đầu Lân': 'bg-red-100 text-red-700',
    'Đuôi Lân': 'bg-orange-100 text-orange-700',
    'Nhạc Công': 'bg-blue-100 text-blue-700',
    'Trợ Lý': 'bg-green-100 text-green-700',
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Quản Lý Thành Viên
          </h1>
          <p className="text-gray-600">
            Danh sách và thông tin các thành viên trong đội
          </p>
        </div>
        <Button className="bg-orange-600 hover:bg-orange-700">
          <Plus className="w-4 h-4 mr-2" />
          Thêm Thành Viên
        </Button>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Tìm kiếm theo tên, vai trò..."
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline">Tất Cả</Button>
              <Button variant="outline">Đang Hoạt Động</Button>
              <Button variant="outline">Tạm Nghỉ</Button>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {members.map((member) => (
              <div
                key={member.id}
                className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-lg">
                      {member.avatar}
                    </span>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {member.name}
                        </h3>
                        <Badge
                          className={`${roleColors[member.role]} mt-1`}
                        >
                          {member.role}
                        </Badge>
                      </div>
                      <Badge
                        variant={
                          member.status === 'active' ? 'default' : 'secondary'
                        }
                        className={
                          member.status === 'active'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-700'
                        }
                      >
                        {member.status === 'active'
                          ? 'Hoạt động'
                          : 'Tạm nghỉ'}
                      </Badge>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Phone className="w-4 h-4" />
                        <span>{member.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Mail className="w-4 h-4" />
                        <span>{member.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Award className="w-4 h-4" />
                        <span>Kinh nghiệm: {member.experience}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1">
                        <Edit className="w-4 h-4 mr-2" />
                        Chỉnh Sửa
                      </Button>
                      <Button size="sm" variant="outline">
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Tổng Thành Viên</p>
                <p className="text-2xl font-bold text-gray-900">18</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Đang Hoạt Động</p>
                <p className="text-2xl font-bold text-gray-900">15</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Đầu Lân</p>
                <p className="text-2xl font-bold text-gray-900">6</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Nhạc Công</p>
                <p className="text-2xl font-bold text-gray-900">4</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
