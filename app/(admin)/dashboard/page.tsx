import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, CalendarDays, TrendingUp, DollarSign, Clock, CircleCheck as CheckCircle } from 'lucide-react';

export default function DashboardPage() {
  const stats = [
    {
      title: 'Tổng Thành Viên',
      value: '18',
      change: '+2 tháng này',
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      title: 'Show Tháng Này',
      value: '12',
      change: '+3 so với tháng trước',
      icon: CalendarDays,
      color: 'bg-green-500',
    },
    {
      title: 'Doanh Thu Tháng',
      value: '45tr',
      change: '+15% so với tháng trước',
      icon: DollarSign,
      color: 'bg-orange-500',
    },
    {
      title: 'Đánh Giá TB',
      value: '4.8',
      change: 'Từ 124 đánh giá',
      icon: TrendingUp,
      color: 'bg-red-500',
    },
  ];

  const upcomingShows = [
    {
      id: 1,
      event: 'Lễ Khai Trương Showroom',
      date: '15/03/2024',
      time: '09:00',
      location: 'Quận 1, TP.HCM',
      status: 'confirmed',
    },
    {
      id: 2,
      event: 'Sinh Nhật Công Ty ABC',
      date: '18/03/2024',
      time: '18:00',
      location: 'Quận 7, TP.HCM',
      status: 'confirmed',
    },
    {
      id: 3,
      event: 'Lễ Động Thổ Dự Án',
      date: '20/03/2024',
      time: '08:00',
      location: 'Quận 2, TP.HCM',
      status: 'pending',
    },
  ];

  const recentRequests = [
    {
      id: 1,
      customer: 'Nguyễn Văn A',
      event: 'Đám Cưới',
      date: '25/03/2024',
      status: 'pending',
    },
    {
      id: 2,
      customer: 'Trần Thị B',
      event: 'Khai Trương',
      date: '28/03/2024',
      status: 'pending',
    },
    {
      id: 3,
      customer: 'Lê Văn C',
      event: 'Sinh Nhật',
      date: '30/03/2024',
      status: 'pending',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Tổng quan hoạt động của đội</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}
                >
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-900 mb-1">
                  {stat.value}
                </p>
                <p className="text-xs text-green-600">{stat.change}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarDays className="w-5 h-5" />
              Lịch Biểu Diễn Sắp Tới
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingShows.map((show) => (
                <div
                  key={show.id}
                  className="flex items-start gap-4 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CalendarDays className="w-6 h-6 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <h4 className="font-semibold text-gray-900">
                        {show.event}
                      </h4>
                      {show.status === 'confirmed' ? (
                        <Badge className="bg-green-100 text-green-700 hover:bg-green-200">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Đã xác nhận
                        </Badge>
                      ) : (
                        <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-200">
                          <Clock className="w-3 h-3 mr-1" />
                          Chờ xác nhận
                        </Badge>
                      )}
                    </div>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p>
                        {show.date} • {show.time}
                      </p>
                      <p>{show.location}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Yêu Cầu Đặt Show Mới
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentRequests.map((request) => (
                <div
                  key={request.id}
                  className="flex items-start gap-4 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 font-semibold text-red-700">
                    {request.customer.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <h4 className="font-semibold text-gray-900">
                          {request.customer}
                        </h4>
                        <p className="text-sm text-gray-600">
                          {request.event}
                        </p>
                      </div>
                      <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-200">
                        Mới
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-500">{request.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
