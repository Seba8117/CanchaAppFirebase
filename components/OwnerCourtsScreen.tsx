import { Building, Plus, Users, Clock, Star, Settings } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { AppHeader } from './AppHeader';

interface OwnerCourtsScreenProps {
  onNavigate: (screen: string, data?: any) => void;
}

export function OwnerCourtsScreen({ onNavigate }: OwnerCourtsScreenProps) {
  const courts = [
    {
      id: 1,
      name: 'Cancha Principal',
      sport: 'Fútbol',
      surface: 'Césped sintético',
      capacity: 22,
      pricePerHour: 25000,
      status: 'available',
      bookingsToday: 6,
      bookingsWeek: 28,
      rating: 4.8,
      totalReviews: 47,
      images: 3,
      amenities: ['Iluminación LED', 'Vestuarios', 'Estacionamiento']
    },
    {
      id: 2,
      name: 'Cancha Básquetball',
      sport: 'Básquetball',
      surface: 'Madera',
      capacity: 10,
      pricePerHour: 20000,
      status: 'occupied',
      bookingsToday: 4,
      bookingsWeek: 18,
      rating: 4.6,
      totalReviews: 32,
      images: 2,
      amenities: ['Aire acondicionado', 'Vestuarios', 'Tribuna']
    },
    {
      id: 3,
      name: 'Cancha Tenis Norte',
      sport: 'Tenis',
      surface: 'Arcilla',
      capacity: 4,
      pricePerHour: 15000,
      status: 'maintenance',
      bookingsToday: 0,
      bookingsWeek: 12,
      rating: 4.9,
      totalReviews: 28,
      images: 4,
      amenities: ['Iluminación nocturna', 'Graderías']
    },
    {
      id: 4,
      name: 'Cancha Fútbol 7',
      sport: 'Fútbol',
      surface: 'Césped natural',
      capacity: 14,
      pricePerHour: 22000,
      status: 'available',
      bookingsToday: 3,
      bookingsWeek: 15,
      rating: 4.7,
      totalReviews: 39,
      images: 3,
      amenities: ['Vestuarios', 'Parrillas', 'Estacionamiento']
    },
    {
      id: 5,
      name: 'Cancha Tenis Sur',
      sport: 'Tenis',
      surface: 'Cemento',
      capacity: 4,
      pricePerHour: 12000,
      status: 'available',
      bookingsToday: 2,
      bookingsWeek: 8,
      rating: 4.5,
      totalReviews: 21,
      images: 2,
      amenities: ['Iluminación básica']
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-[#E8F5E9] text-[#2E7D32]';
      case 'occupied': return 'bg-[#FFEBEE] text-[#C62828]';
      case 'maintenance': return 'bg-[#FFF3E0] text-[#E65100]';
      default: return 'bg-[#E3F2FD] text-[#1565C0]';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'available': return 'Disponible';
      case 'occupied': return 'Ocupada';
      case 'maintenance': return 'Mantenimiento';
      default: return status;
    }
  };

  const getSportIcon = (sport: string) => {
    switch (sport) {
      case 'Fútbol': return '⚽';
      case 'Básquetball': return '🏀';
      case 'Tenis': return '🎾';
      default: return '🏟️';
    }
  };

  return (
    <div className="min-h-screen bg-transparent pb-32 relative overflow-hidden">
      {/* Background matching dashboard */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#f4b400] via-[#ffd54f] to-[#ffeb3b]"></div>
      <div className="absolute inset-0 bg-gradient-to-br from-[#172c44]/15 via-transparent to-[#00a884]/10"></div>
      <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-bl from-[#172c44]/20 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/3 left-0 w-64 h-64 bg-gradient-to-tr from-[#00a884]/25 to-transparent rounded-full blur-3xl"></div>
      
      {/* Content */}
      <div className="relative z-10">
        <AppHeader 
          title="🏟️ Mis Canchas" 
          showLogo={true}
          titleClassName="font-['Outfit'] font-black text-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-orange-500 bg-clip-text text-transparent"
        />

        <div className="px-4 py-6 space-y-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4">
            <Card className="bg-gradient-to-br from-emerald-500 via-green-600 to-teal-700 border-0 transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl">
              <CardContent className="p-5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -translate-y-8 translate-x-8"></div>
                <div className="relative z-10 text-center">
                  <p className="font-['Outfit'] font-black text-3xl text-white leading-none">{courts.length}</p>
                  <p className="font-['Outfit'] font-semibold text-sm text-emerald-100 mt-1">🏟️ Canchas</p>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-orange-500 via-amber-600 to-yellow-600 border-0 transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl">
              <CardContent className="p-5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-10 translate-x-10"></div>
                <div className="relative z-10 text-center">
                  <p className="font-['Outfit'] font-black text-3xl text-white leading-none">
                    {courts.reduce((acc, court) => acc + court.bookingsToday, 0)}
                  </p>
                  <p className="font-['Outfit'] font-semibold text-sm text-orange-100 mt-1">📅 Hoy</p>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-indigo-500 via-indigo-600 to-purple-700 border-0 transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl">
              <CardContent className="p-5 relative overflow-hidden">
                <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/5 rounded-full translate-y-6 -translate-x-6"></div>
                <div className="relative z-10 text-center">
                  <p className="font-['Outfit'] font-black text-3xl text-white leading-none">
                    {(courts.reduce((acc, court) => acc + court.rating, 0) / courts.length).toFixed(1)}
                  </p>
                  <p className="font-['Outfit'] font-semibold text-sm text-indigo-100 mt-1">⭐ Rating</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Courts List */}
          <div className="space-y-4">
            {courts.map((court, index) => (
              <Card key={court.id} className="bg-white/80 backdrop-blur-sm shadow-xl hover:shadow-2xl border-0 transform hover:-translate-y-1 transition-all duration-300 rounded-2xl overflow-hidden">
                
                {/* Línea de color superior */}
                <div className={`absolute top-0 left-0 right-0 h-1 ${
                  court.sport === 'Fútbol' ? 'bg-gradient-to-r from-emerald-500 to-teal-500' :
                  court.sport === 'Básquetball' ? 'bg-gradient-to-r from-orange-500 to-amber-500' :
                  'bg-gradient-to-r from-indigo-500 to-purple-500'
                }`}></div>
                
                <CardContent className="p-5 relative">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`w-3 h-3 rounded-full ${
                          court.sport === 'Fútbol' ? 'bg-emerald-400' :
                          court.sport === 'Básquetball' ? 'bg-orange-400' :
                          'bg-indigo-400'
                        } animate-pulse`}></div>
                        <h3 className="font-['Outfit'] font-bold text-lg text-slate-800">{court.name}</h3>
                      </div>
                      
                      <div className="ml-6 mb-3">
                        <p className="font-['Outfit'] font-semibold text-base text-slate-700 mb-1">
                          {getSportIcon(court.sport)} {court.sport}
                        </p>
                        <div className="flex items-center gap-3 text-sm text-slate-500">
                          <span className="flex items-center gap-1">
                            <Users size={14} />
                            {court.capacity} jugadores
                          </span>
                          <span>•</span>
                          <span>{court.surface}</span>
                        </div>
                      </div>

                      <div className="ml-6 flex items-center gap-4 text-sm text-slate-500">
                        <span className="flex items-center gap-1">
                          <Star size={14} className="text-[#f4b400]" fill="currentColor" />
                          {court.rating} ({court.totalReviews})
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock size={14} />
                          {court.bookingsToday} hoy
                        </span>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className="font-['Outfit'] font-black text-xl bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                        ${court.pricePerHour.toLocaleString()}
                      </p>
                      <p className="font-['Outfit'] font-medium text-xs text-slate-400 mt-1">COP</p>
                      
                      {/* Estado de la cancha */}
                      <div className="mt-3">
                        <Badge className={`text-xs font-['Outfit'] font-semibold px-3 py-1 rounded-full ${getStatusColor(court.status)}`}>
                          {getStatusText(court.status)}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 mt-4 pt-3 border-t border-slate-100">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="border-emerald-200 text-emerald-700 hover:bg-emerald-50 font-['Outfit'] font-semibold rounded-xl px-4 py-2 text-xs h-8 flex-1"
                      onClick={() => onNavigate('court-detail', court)}
                    >
                      Ver Detalles
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="border-blue-200 text-blue-700 hover:bg-blue-50 font-['Outfit'] font-semibold rounded-xl px-4 py-2 text-xs h-8 flex-1"
                      onClick={() => onNavigate('court-schedule', court)}
                    >
                      Horarios
                    </Button>
                    <Button 
                      variant="outline" 
                      size="icon"
                      className="border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl h-8 w-8"
                      onClick={() => onNavigate('court-settings', court)}
                    >
                      <Settings size={14} />
                    </Button>
                  </div>
              </CardContent>
            </Card>
          ))}
        </div>

          {/* Add Court Button */}
          <Card className="border-2 border-dashed border-[#00a884]/50 hover:border-[#00a884] transition-all duration-300 bg-white/40 backdrop-blur-sm hover:bg-white/60 rounded-2xl transform hover:scale-105">
            <CardContent className="p-6">
              <Button 
                variant="ghost" 
                className="w-full h-20 text-[#00a884] hover:text-[#172c44] hover:bg-gradient-to-r hover:from-[#00a884]/10 hover:to-[#172c44]/10 font-['Outfit'] font-bold transition-all duration-300 rounded-xl"
                onClick={() => onNavigate('add-court')}
              >
                <div className="flex flex-col items-center gap-3">
                  <Plus size={28} />
                  <span className="text-lg">🏟️ Agregar Nueva Cancha</span>
                </div>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}