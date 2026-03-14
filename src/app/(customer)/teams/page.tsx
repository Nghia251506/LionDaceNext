import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, MapPin, Users, Phone } from 'lucide-react';

export default function TeamsPage() {
  const teams = [
    {
      id: 1,
      name: 'Đội Lân Sư Rồng Hồng Phúc',
      location: 'Quận 5, TP.HCM',
      members: 15,
      rating: 4.8,
      specialty: 'Múa trên cột cao',
      image: 'https://images.pexels.com/photos/7991214/pexels-photo-7991214.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 2,
      name: 'Đội Lân Kim Long',
      location: 'Quận 1, TP.HCM',
      members: 20,
      rating: 4.9,
      specialty: 'Múa rồng & lân',
      image: 'https://images.pexels.com/photos/7991168/pexels-photo-7991168.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 3,
      name: 'Đội Lân Thiên Long',
      location: 'Quận 3, TP.HCM',
      members: 18,
      rating: 4.7,
      specialty: 'Lân truyền thống',
      image: 'https://images.pexels.com/photos/7991215/pexels-photo-7991215.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 4,
      name: 'Đội Lân Phương Nam',
      location: 'Quận 10, TP.HCM',
      members: 12,
      rating: 4.6,
      specialty: 'Biểu diễn hiện đại',
      image: 'https://images.pexels.com/photos/7991169/pexels-photo-7991169.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 5,
      name: 'Đội Lân Minh Châu',
      location: 'Quận 7, TP.HCM',
      members: 16,
      rating: 4.8,
      specialty: 'Lân sư rồng kết hợp',
      image: 'https://images.pexels.com/photos/7991213/pexels-photo-7991213.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 6,
      name: 'Đội Lân Bảo Linh',
      location: 'Quận Bình Thạnh, TP.HCM',
      members: 14,
      rating: 4.5,
      specialty: 'Lân truyền thống Nam Bộ',
      image: 'https://images.pexels.com/photos/7991216/pexels-photo-7991216.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Các Đội Lân Chuyên Nghiệp
        </h1>
        <p className="text-gray-600">
          Khám phá và lựa chọn đội lân phù hợp cho sự kiện của bạn
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teams.map((team) => (
          <Card key={team.id} className="overflow-hidden hover:shadow-xl transition-shadow">
            <div className="relative h-48 overflow-hidden">
              <img
                src={team.image}
                alt={team.name}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="font-semibold text-sm">{team.rating}</span>
              </div>
            </div>

            <CardHeader>
              <CardTitle className="text-xl">{team.name}</CardTitle>
              <Badge className="w-fit bg-red-100 text-red-700 hover:bg-red-200">
                {team.specialty}
              </Badge>
            </CardHeader>

            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">{team.location}</span>
              </div>

              <div className="flex items-center gap-2 text-gray-600">
                <Users className="w-4 h-4" />
                <span className="text-sm">{team.members} thành viên</span>
              </div>

              <div className="pt-4 flex gap-2">
                <Button className="flex-1 bg-red-600 hover:bg-red-700">
                  Xem Chi Tiết
                </Button>
                <Button variant="outline" size="icon">
                  <Phone className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
