import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { CalendarDays, DollarSign, PawPrint, Clock, TrendingUp, ArrowRight, Plus } from 'lucide-react';
import StatusBadge from '@/components/StatusBadge';
import { getTodayAppointments, getPet, getClient, getGroomer, getService, appointments, pets, clients } from '@/lib/data';

export default function Dashboard() {
  const todayAppts = getTodayAppointments();
  const completedToday = todayAppts.filter(a => a.status === 'completed').length;
  const inProgressToday = todayAppts.filter(a => a.status === 'in-progress').length;
  const todayRevenue = todayAppts.filter(a => a.status !== 'cancelled').reduce((sum, a) => sum + a.totalPrice, 0);
  const weekRevenue = appointments.filter(a => a.status !== 'cancelled').reduce((sum, a) => sum + a.totalPrice, 0);

  return (
    <div className="space-y-6 max-w-7xl">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Good morning, Rachel! 🐾</h1>
          <p className="text-muted-foreground mt-1">
            You have <span className="font-semibold text-foreground">{todayAppts.length} appointments</span> today
          </p>
        </div>
        <Link to="/book">
          <Button className="gap-2 bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4" />
            New Booking
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <CalendarDays className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{todayAppts.length}</p>
                <p className="text-xs text-muted-foreground">Today's Appts</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                <Clock className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{inProgressToday}</p>
                <p className="text-xs text-muted-foreground">In Progress</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">${todayRevenue}</p>
                <p className="text-xs text-muted-foreground">Today's Revenue</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">${weekRevenue}</p>
                <p className="text-xs text-muted-foreground">This Week</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Today's Schedule</h2>
            <Link to="/calendar" className="text-sm text-primary hover:underline flex items-center gap-1">
              View Calendar <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {todayAppts.map(appt => {
              const pet = getPet(appt.petId);
              const client = getClient(appt.clientId);
              const groomer = getGroomer(appt.groomerId);
              const serviceNames = appt.serviceIds.map(id => getService(id)?.name).filter(Boolean);
              return (
                <Card key={appt.id} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div
                        className="w-1 self-stretch rounded-full shrink-0"
                        style={{ backgroundColor: groomer?.color }}
                      />
                      <img
                        src={pet?.photo}
                        alt={pet?.name}
                        className="w-12 h-12 rounded-lg object-cover shrink-0"
                        loading="lazy"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-semibold">{pet?.name} <span className="text-muted-foreground font-normal text-sm">({pet?.breed})</span></p>
                            <p className="text-sm text-muted-foreground">{client?.name}</p>
                          </div>
                          <StatusBadge status={appt.status} />
                        </div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-sm">
                          <span className="font-medium text-primary">{appt.time}</span>
                          <span className="text-muted-foreground">{appt.duration} min</span>
                          <span className="text-muted-foreground">{groomer?.name}</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">{serviceNames.join(' • ')}</p>
                        {appt.notes && (
                          <p className="text-xs text-amber-600 mt-1 bg-amber-50 px-2 py-1 rounded inline-block">
                            📝 {appt.notes}
                          </p>
                        )}
                      </div>
                      <p className="font-semibold text-primary shrink-0">${appt.totalPrice}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        <div className="space-y-6">
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Groomers Today</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {['g1', 'g2', 'g3', 'g4'].map(gId => {
                const groomer = getGroomer(gId);
                const gAppts = todayAppts.filter(a => a.groomerId === gId);
                return (
                  <div key={gId} className="flex items-center gap-3">
                    <Avatar className="w-9 h-9">
                      <AvatarImage src={groomer?.avatar} alt={groomer?.name} />
                      <AvatarFallback>{groomer?.name?.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{groomer?.name}</p>
                      <p className="text-xs text-muted-foreground">{gAppts.length} appointments</p>
                    </div>
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: groomer?.color }}
                    />
                  </div>
                );
              })}
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Recent Pets</CardTitle>
                <Link to="/pets" className="text-sm text-primary hover:underline">View all</Link>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {pets.slice(0, 5).map(pet => (
                <div key={pet.id} className="flex items-center gap-3">
                  <img
                    src={pet.photo}
                    alt={pet.name}
                    className="w-9 h-9 rounded-lg object-cover"
                    loading="lazy"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{pet.name}</p>
                    <p className="text-xs text-muted-foreground">{pet.breed}</p>
                  </div>
                  <PawPrint className="w-4 h-4 text-muted-foreground/40" />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm bg-gradient-to-br from-primary/5 to-secondary/5">
            <CardContent className="p-4 text-center">
              <p className="text-3xl mb-2">🌟</p>
              <p className="font-semibold text-sm">Quick Stats</p>
              <div className="grid grid-cols-2 gap-3 mt-3">
                <div>
                  <p className="text-xl font-bold text-primary">{pets.length}</p>
                  <p className="text-xs text-muted-foreground">Total Pets</p>
                </div>
                <div>
                  <p className="text-xl font-bold text-primary">{clients.length}</p>
                  <p className="text-xs text-muted-foreground">Clients</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
