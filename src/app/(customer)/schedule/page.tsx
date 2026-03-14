import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, MapPin, Ticket } from 'lucide-react';

export default function SchedulePage() {
  const events = [
    {
      id: 1,
      team: 'Đội Lân Sư Rồng Hồng Phúc',
      event: 'Lễ Khai Trương Showroom',
      date: '15/03/2024',
      time: '09:00 - 11:00',
      location: 'Quận 1, TP.HCM',
      type: 'Công khai',
      status: 'Còn vé',
    },
    {
      id: 2,
      team: 'Đội Lân Kim Long',
      event: 'Lễ Hội Tết Nguyên Đán',
      date: '20/03/2024',
      time: '19:00 - 21:00',
      location: 'Công viên Lê Văn Tám',
      type: 'Miễn phí',
      status: 'Sắp diễn ra',
    },
    {
      id: 3,
      team: 'Đội Lân Thiên Long',
      event: 'Sinh Nhật Công Ty',
      date: '22/03/2024',
      time: '18:00 - 20:00',
      location: 'Quận 3, TP.HCM',
      type: 'Riêng tư',
      status: 'Đã đặt',
    },
    {
      id: 4,
      team: 'Đội Lân Phương Nam',
      event: 'Lễ Khai Trương Nhà Hàng',
      date: '25/03/2024',
      time: '10:00 - 12:00',
      location: 'Quận 7, TP.HCM',
      type: 'Công khai',
      status: 'Còn vé',
    },
    {
      id: 5,
      team: 'Đội Lân Minh Châu',
      event: 'Lễ Động Thổ Dự Án',
      date: '28/03/2024',
      time: '08:00 - 10:00',
      location: 'Quận 2, TP.HCM',
      type: 'Riêng tư',
      status: 'Đã đặt',
    },
    {
      id: 6,
      team: 'Đội Lân Bảo Linh',
      event: 'Lễ Hội Văn Hóa Truyền Thống',
      date: '30/03/2024',
      time: '16:00 - 18:00',
      location: 'Quận 5, TP.HCM',
      type: 'Công khai',
      status: 'Còn vé',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Lịch Biểu Diễn
        </h1>
        <p className="text-gray-600">
          Xem lịch các buổi biểu diễn sắp tới và đặt vé
        </p>
      </div>

      <div className="grid gap-6">
        {events.map((event) => (
          <Card key={event.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1 space-y-3">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-1">
                      {event.event}
                    </h3>
                    <p className="text-red-600 font-medium">{event.team}</p>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{event.date}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{event.time}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{event.location}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Badge
                      variant={event.type === 'Công khai' ? 'default' : 'secondary'}
                      className={
                        event.type === 'Công khai'
                          ? 'bg-green-100 text-green-700 hover:bg-green-200'
                          : ''
                      }
                    >
                      {event.type}
                    </Badge>
                    <Badge
                      variant={event.status === 'Còn vé' ? 'default' : 'secondary'}
                      className={
                        event.status === 'Còn vé'
                          ? 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                          : ''
                      }
                    >
                      {event.status}
                    </Badge>
                  </div>
                </div>

                <div className="flex md:flex-col gap-2">
                  {event.status === 'Còn vé' && (
                    <Button className="bg-red-600 hover:bg-red-700">
                      <Ticket className="w-4 h-4 mr-2" />
                      Đặt Vé
                    </Button>
                  )}
                  <Button variant="outline">Xem Chi Tiết</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
