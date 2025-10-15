import { Settings, Edit, Star, Building, Calendar, TrendingUp, MapPin, Phone, Mail, LogOut, AlertTriangle } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from './ui/alert-dialog';

interface OwnerProfileProps {
  onNavigate: (screen: string) => void;
  onLogout: () => void;
}

export function OwnerProfile({ onNavigate, onLogout }: OwnerProfileProps) {
  const ownerStats = {
    totalCourts: 5,
    totalBookings: 847,
    rating: 4.8,
    monthlyRevenue: 2850000,
    yearsInBusiness: 3,
    totalTournaments: 12
  };

  const businessInfo = {
    name: "Complejo Deportivo Los Pinos",
    ownerName: "María González",
    email: "maria@lospinos.cl",
    phone: "+56 9 8765 4321",
    address: "Av. Los Pinos 1234, Las Condes, Santiago",
    description: "Complejo deportivo moderno con canchas de última generación para fútbol, básquetball y tenis. Más de 3 años sirviendo a la comunidad deportiva.",
    founded: "2021",
    specialties: ["Fútbol", "Básquetball", "Tenis", "Torneos"]
  };

  const recentActivity = [
    {
      id: 1,
      type: 'booking',
      description: 'Nueva reserva en Cancha Principal',
      time: 'Hace 2 horas',
      amount: 50000
    },
    {
      id: 2,
      type: 'tournament',
      description: 'Inscripción al Torneo Copa Primavera',
      time: 'Hace 4 horas',
      amount: null
    },
    {
      id: 3,
      type: 'review',
      description: 'Nueva reseña de 5 estrellas',
      time: 'Hace 1 día',
      amount: null
    },
    {
      id: 4,
      type: 'booking',
      description: 'Reserva completada - Cancha Tenis Norte',
      time: 'Hace 1 día',
      amount: 30000
    }
  ];

  const achievements = [
    { id: 1, title: 'Primer Mes', description: 'Completaste tu primer mes', icon: '🎉', unlocked: true },
    { id: 2, title: 'Popular', description: '100 reservas completadas', icon: '⭐', unlocked: true },
    { id: 3, title: 'Organizador', description: 'Creaste 5 torneos', icon: '🏆', unlocked: true },
    { id: 4, title: 'Cinco Estrellas', description: 'Mantén 4.5+ rating por 3 meses', icon: '🌟', unlocked: true },
    { id: 5, title: 'Empresario', description: 'Genera $1M+ en un mes', icon: '💰', unlocked: false },
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'booking': return '📅';
      case 'tournament': return '🏆';
      case 'review': return '⭐';
      default: return '📌';
    }
  };

  return (
    <div className="min-h-screen bg-transparent pb-20 relative overflow-hidden">
      {/* Background matching dashboard */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#f4b400] via-[#ffd54f] to-[#ffeb3b]"></div>
      <div className="absolute inset-0 bg-gradient-to-br from-[#172c44]/15 via-transparent to-orange-500/10"></div>
      <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-bl from-[#172c44]/20 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/3 left-0 w-64 h-64 bg-gradient-to-tr from-purple-600/25 to-transparent rounded-full blur-3xl"></div>
      
      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-orange-500 text-white p-6 rounded-b-3xl mx-4 mt-4 shadow-2xl backdrop-blur-sm border border-white/20">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-4">
              <Avatar className="w-20 h-20 border-4 border-[#f4b400] shadow-xl">
                <AvatarFallback className="bg-gradient-to-br from-[#f4b400] to-[#ffd54f] text-[#172c44] font-['Outfit'] font-black text-2xl">
                  MG
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="font-['Outfit'] font-black text-2xl mb-1">{businessInfo.ownerName}</h1>
                <p className="font-['Outfit'] font-semibold text-sm opacity-90">{businessInfo.name}</p>
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center gap-1 bg-[#f4b400]/20 backdrop-blur-sm rounded-full px-3 py-1">
                    <Star className="text-[#f4b400]" size={16} fill="currentColor" />
                    <span className="font-['Outfit'] font-bold">{ownerStats.rating}</span>
                  </div>
                  <span className="font-['Outfit'] font-medium text-sm opacity-80">{ownerStats.totalBookings} reservas</span>
                </div>
              </div>
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-white hover:bg-[#f4b400]/20 backdrop-blur-sm rounded-xl shadow-lg"
              onClick={() => onNavigate('edit-owner-profile')}
            >
              <Settings size={22} />
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="text-center bg-white/20 backdrop-blur-sm rounded-2xl p-4">
              <p className="font-['Outfit'] font-black text-3xl">{ownerStats.totalCourts}</p>
              <p className="font-['Outfit'] font-semibold text-sm opacity-80">🏟️ Canchas</p>
            </div>
            <div className="text-center bg-white/20 backdrop-blur-sm rounded-2xl p-4">
              <p className="font-['Outfit'] font-black text-3xl">{ownerStats.totalTournaments}</p>
              <p className="font-['Outfit'] font-semibold text-sm opacity-80">🏆 Torneos</p>
            </div>
            <div className="text-center bg-white/20 backdrop-blur-sm rounded-2xl p-4">
              <p className="font-['Outfit'] font-black text-xl">${(ownerStats.monthlyRevenue / 1000000).toFixed(1)}M</p>
              <p className="font-['Outfit'] font-semibold text-sm opacity-80">💰 Ingresos/mes</p>
            </div>
          </div>
        </div>

        <div className="p-4">
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 bg-white/70 backdrop-blur-md rounded-2xl p-1.5 shadow-lg border border-white/20">
              <TabsTrigger 
                value="overview"
                className="rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-600 data-[state=active]:to-purple-600 data-[state=active]:text-white data-[state=active]:shadow-lg text-slate-600 font-['Outfit'] font-semibold text-sm transition-all duration-300 data-[state=active]:scale-105"
              >
                📊 Resumen
              </TabsTrigger>
              <TabsTrigger 
                value="business"
                className="rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-600 data-[state=active]:to-purple-600 data-[state=active]:text-white data-[state=active]:shadow-lg text-slate-600 font-['Outfit'] font-semibold text-sm transition-all duration-300 data-[state=active]:scale-105"
              >
                🏢 Negocio
              </TabsTrigger>
              <TabsTrigger 
                value="activity"
                className="rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-600 data-[state=active]:to-purple-600 data-[state=active]:text-white data-[state=active]:shadow-lg text-slate-600 font-['Outfit'] font-semibold text-sm transition-all duration-300 data-[state=active]:scale-105"
              >
                ⚡ Actividad
              </TabsTrigger>
              <TabsTrigger 
                value="achievements"
                className="rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-600 data-[state=active]:to-purple-600 data-[state=active]:text-white data-[state=active]:shadow-lg text-slate-600 font-['Outfit'] font-semibold text-sm transition-all duration-300 data-[state=active]:scale-105"
              >
                🏆 Logros
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <Card className="bg-white/80 backdrop-blur-sm shadow-xl hover:shadow-2xl border-0 transform hover:-translate-y-1 transition-all duration-300 rounded-2xl overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 to-orange-500"></div>
                <CardHeader>
                  <CardTitle className="font-['Outfit'] font-black text-xl bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent flex items-center gap-2">
                    <Building size={24} className="text-[#172c44]" />
                    🏢 Información del Negocio
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-4 text-center">
                      <p className="font-['Outfit'] font-black text-3xl text-indigo-700">{ownerStats.totalCourts}</p>
                      <p className="font-['Outfit'] font-semibold text-xs text-indigo-600 mt-1">🏟️ Canchas Activas</p>
                    </div>
                    <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl p-4 text-center">
                      <p className="font-['Outfit'] font-black text-3xl text-emerald-700">{ownerStats.yearsInBusiness}</p>
                      <p className="font-['Outfit'] font-semibold text-xs text-emerald-600 mt-1">📅 Años en Servicio</p>
                    </div>
                    <div className="bg-gradient-to-br from-yellow-50 to-amber-100 rounded-2xl p-4 text-center">
                      <p className="font-['Outfit'] font-black text-3xl text-amber-700">{ownerStats.rating}</p>
                      <p className="font-['Outfit'] font-semibold text-xs text-amber-600 mt-1">⭐ Rating Promedio</p>
                    </div>
                    <div className="bg-gradient-to-br from-purple-50 to-violet-100 rounded-2xl p-4 text-center">
                      <p className="font-['Outfit'] font-black text-3xl text-violet-700">{businessInfo.founded}</p>
                      <p className="font-['Outfit'] font-semibold text-xs text-violet-600 mt-1">🚀 Fundado</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Button 
                      className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-['Outfit'] font-bold shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl"
                      onClick={() => onNavigate('edit-owner-profile')}
                    >
                      <Edit size={18} className="mr-2" />
                      ✏️ Editar Perfil del Negocio
                    </Button>
                    
                    <Button 
                      variant="outline" 
                      className="w-full border-orange-300 text-orange-600 hover:bg-orange-50 font-['Outfit'] font-semibold rounded-xl"
                      onClick={() => onNavigate('report-team')}
                    >
                      <AlertTriangle size={18} className="mr-2" />
                      ⚠️ Reportar Equipo
                    </Button>
                    
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button 
                          variant="outline" 
                          className="w-full border-red-300 text-red-600 hover:bg-red-50 font-['Outfit'] font-semibold rounded-xl"
                        >
                          <LogOut size={18} className="mr-2" />
                          🚪 Cerrar Sesión
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent className="font-['Outfit']">
                        <AlertDialogHeader>
                          <AlertDialogTitle className="font-['Outfit'] font-bold">¿Cerrar sesión?</AlertDialogTitle>
                          <AlertDialogDescription className="font-['Outfit']">
                            ¿Estás seguro que quieres cerrar tu sesión empresarial? Tendrás que volver a iniciar sesión para gestionar tu negocio.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel className="font-['Outfit'] font-semibold">Cancelar</AlertDialogCancel>
                          <AlertDialogAction 
                            onClick={onLogout}
                            className="bg-red-600 hover:bg-red-700 text-white font-['Outfit'] font-bold"
                          >
                            Cerrar Sesión
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm shadow-xl hover:shadow-2xl border-0 transform hover:-translate-y-1 transition-all duration-300 rounded-2xl overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#f4b400] to-[#ffd54f]"></div>
                <CardHeader>
                  <CardTitle className="font-['Outfit'] font-black text-xl bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">🎯 Especialidades</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-3">
                    {businessInfo.specialties.map((specialty, index) => (
                      <Badge 
                        key={index} 
                        className="bg-gradient-to-r from-purple-600 to-orange-500 text-white font-['Outfit'] font-bold px-4 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                      >
                        {specialty === 'Fútbol' ? '⚽' : 
                         specialty === 'Básquetball' ? '🏀' : 
                         specialty === 'Tenis' ? '🎾' : '🏆'} {specialty}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Business Tab */}
            <TabsContent value="business" className="space-y-6">
              <Card className="bg-white/80 backdrop-blur-sm shadow-xl hover:shadow-2xl border-0 transform hover:-translate-y-1 transition-all duration-300 rounded-2xl overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-600 to-purple-600"></div>
                <CardHeader>
                  <CardTitle className="font-['Outfit'] font-black text-xl bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent flex items-center gap-2">
                    <Building size={24} className="text-[#172c44]" />
                    🏢 Datos del Complejo
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-4">
                    <p className="font-['Outfit'] font-semibold text-sm text-indigo-600">🏢 Nombre del Negocio</p>
                    <p className="font-['Outfit'] font-bold text-lg text-indigo-800">{businessInfo.name}</p>
                  </div>
                  
                  <div className="flex items-start gap-3 bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl p-4">
                    <MapPin size={20} className="text-emerald-600 mt-1" />
                    <div className="flex-1">
                      <p className="font-['Outfit'] font-semibold text-sm text-emerald-600">📍 Dirección</p>
                      <p className="font-['Outfit'] font-bold text-emerald-800">{businessInfo.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-gradient-to-br from-orange-50 to-amber-100 rounded-2xl p-4">
                    <Mail size={20} className="text-amber-600 mt-1" />
                    <div className="flex-1">
                      <p className="font-['Outfit'] font-semibold text-sm text-amber-600">📧 Correo Electrónico</p>
                      <p className="font-['Outfit'] font-bold text-amber-800">{businessInfo.email}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-gradient-to-br from-purple-50 to-violet-100 rounded-2xl p-4">
                    <Phone size={20} className="text-violet-600 mt-1" />
                    <div className="flex-1">
                      <p className="font-['Outfit'] font-semibold text-sm text-violet-600">📞 Teléfono</p>
                      <p className="font-['Outfit'] font-bold text-violet-800">{businessInfo.phone}</p>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-slate-50 to-gray-100 rounded-2xl p-4">
                    <p className="font-['Outfit'] font-semibold text-sm text-slate-600">📋 Descripción</p>
                    <p className="font-['Outfit'] font-medium text-slate-800 leading-relaxed">{businessInfo.description}</p>
                  </div>
              </CardContent>
            </Card>

              <Card className="bg-white/80 backdrop-blur-sm shadow-xl hover:shadow-2xl border-0 transform hover:-translate-y-1 transition-all duration-300 rounded-2xl overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#f4b400] to-[#ffd54f]"></div>
                <CardHeader>
                  <CardTitle className="font-['Outfit'] font-black text-xl bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent flex items-center gap-2">
                    <TrendingUp size={24} className="text-[#f4b400]" />
                    📊 Estadísticas del Mes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center bg-gradient-to-r from-emerald-50 to-green-100 rounded-xl p-4">
                      <span className="font-['Outfit'] font-semibold text-emerald-700">💰 Ingresos Totales</span>
                      <span className="font-['Outfit'] font-black text-xl text-emerald-800">
                        ${ownerStats.monthlyRevenue.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between items-center bg-gradient-to-r from-blue-50 to-indigo-100 rounded-xl p-4">
                      <span className="font-['Outfit'] font-semibold text-indigo-700">📅 Reservas Completadas</span>
                      <span className="font-['Outfit'] font-black text-xl text-indigo-800">{ownerStats.totalBookings}</span>
                    </div>
                    <div className="flex justify-between items-center bg-gradient-to-r from-purple-50 to-violet-100 rounded-xl p-4">
                      <span className="font-['Outfit'] font-semibold text-violet-700">🏆 Torneos Organizados</span>
                      <span className="font-['Outfit'] font-black text-xl text-violet-800">{ownerStats.totalTournaments}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
          </TabsContent>

            {/* Activity Tab */}
            <TabsContent value="activity" className="space-y-6">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="font-['Outfit'] font-black text-xl bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">⚡ Actividad Reciente</h2>
                  <p className="font-['Outfit'] font-medium text-sm text-slate-500 mt-1">Últimos movimientos de tu negocio</p>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="font-['Outfit'] font-bold text-sm bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent hover:from-indigo-700 hover:to-purple-700 transition-all duration-200"
                >
                  Ver Historial →
                </Button>
              </div>

              {recentActivity.map((activity, index) => (
                <Card key={activity.id} className="bg-white/80 backdrop-blur-sm shadow-xl hover:shadow-2xl border-0 transform hover:-translate-y-1 transition-all duration-300 rounded-2xl overflow-hidden">
                  <div className={`absolute top-0 left-0 right-0 h-1 ${
                    activity.type === 'booking' ? 'bg-gradient-to-r from-emerald-500 to-teal-500' :
                    activity.type === 'tournament' ? 'bg-gradient-to-r from-orange-500 to-amber-500' :
                    'bg-gradient-to-r from-indigo-500 to-purple-500'
                  }`}></div>
                  
                  <CardContent className="p-5 relative">
                    <div className="flex items-start gap-4">
                      <div className={`w-3 h-3 rounded-full mt-2 ${
                        activity.type === 'booking' ? 'bg-emerald-400' :
                        activity.type === 'tournament' ? 'bg-orange-400' :
                        'bg-indigo-400'
                      } animate-pulse`}></div>
                      <div className="text-3xl">{getActivityIcon(activity.type)}</div>
                      <div className="flex-1">
                        <p className="font-['Outfit'] font-bold text-lg text-slate-800">{activity.description}</p>
                        <p className="font-['Outfit'] font-medium text-sm text-slate-500 mt-1">{activity.time}</p>
                      </div>
                      {activity.amount && (
                        <div className="text-right">
                          <p className="font-['Outfit'] font-black text-xl bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                            +${activity.amount.toLocaleString()}
                          </p>
                          <p className="font-['Outfit'] font-medium text-xs text-slate-400 mt-1">COP</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            {/* Achievements Tab */}
            <TabsContent value="achievements" className="space-y-6">
              <div className="mb-6">
                <h2 className="font-['Outfit'] font-black text-xl bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">🏆 Logros Empresariales</h2>
                <p className="font-['Outfit'] font-medium text-sm text-slate-500 mt-1">Reconocimientos por tu excelencia empresarial</p>
              </div>
              
              <div className="grid gap-4">
                {achievements.map((achievement, index) => (
                  <Card 
                    key={achievement.id}
                    className={`${
                      achievement.unlocked 
                        ? 'bg-white/80 backdrop-blur-sm shadow-xl hover:shadow-2xl border-0 transform hover:-translate-y-1 transition-all duration-300' 
                        : 'bg-gray-200/60 backdrop-blur-sm border-0 opacity-60'
                    } rounded-2xl overflow-hidden`}
                  >
                    {achievement.unlocked && (
                      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#f4b400] to-[#ffd54f]"></div>
                    )}
                    
                    <CardContent className="p-5 relative">
                      <div className="flex items-center gap-4">
                        <div className={`text-4xl ${achievement.unlocked ? 'animate-pulse' : 'grayscale'}`}>
                          {achievement.icon}
                        </div>
                        <div className="flex-1">
                          <h3 className={`font-['Outfit'] font-bold text-lg ${
                            achievement.unlocked ? 'text-slate-800' : 'text-gray-500'
                          }`}>
                            {achievement.title}
                          </h3>
                          <p className={`font-['Outfit'] font-medium text-sm ${
                            achievement.unlocked ? 'text-slate-600' : 'text-gray-400'
                          }`}>
                            {achievement.description}
                          </p>
                        </div>
                        {achievement.unlocked && (
                          <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}