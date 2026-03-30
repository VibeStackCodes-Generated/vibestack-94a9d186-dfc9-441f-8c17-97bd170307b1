import { useState, useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { appointments, groomers, getPet, getClient, getGroomer, getService } from '@/lib/data';
import StatusBadge from '@/components/StatusBadge';
import { cn } from '@/lib/utils';

const timeSlots = Array.from({ length: 18 }, (_, i) => {
  const hour = Math.floor(i / 2) + 8;
  const min = i % 2 === 0 ? '00' : '30';
  return `${hour.toString().padStart(2, '0')}:${min}`;
});

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedGroomer, setSelectedGroomer] = useState<string | null>(null);

  const dateStr = currentDate.toISOString().split('T')[0];
  const dayAppts = useMemo(() => {
    return appointments
      .filter(a => a.date === dateStr && (selectedGroomer ? a.groomerId === selectedGroomer : true))
      .sort((a, b) => a.time.localeCompare(b.time));
  }, [dateStr, selectedGroomer]);

  const navigate = (dir: number) => {
    const d = new Date(currentDate);
    d.setDate(d.getDate() + dir);
    setCurrentDate(d);
  };

  const isToday = dateStr === new Date().toISOString().split('T')[0];

  return (
    <div className="space-y-6 max-w-7xl">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Calendar</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {dayAppts.length} appointment{dayAppts.length !== 1 ? 's' : ''} scheduled
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={() => navigate(-1)}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button
            variant={isToday ? 'default' : 'outline'}
            onClick={() => setCurrentDate(new Date())}
            className="min-w-[160px]"
          >
            {currentDate.toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric' })}
          </Button>
          <Button variant="outline" size="icon" onClick={() => navigate(1)}>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="flex gap-2 flex-wrap">
        <Button
          variant={selectedGroomer === null ? 'default' : 'outline'}
          size="sm"
          onClick={() => setSelectedGroomer(null)}
        >
          All Groomers
        </Button>
        {groomers.map(g => (
          <Button
            key={g.id}
            variant={selectedGroomer === g.id ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedGroomer(g.id)}
            className="gap-2"
          >
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: g.color }} />
            {g.name.split(' ')[0]}
          </Button>
        ))}
      </div>

      <Card className="border-0 shadow-sm overflow-hidden">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <div className="min-w-[600px]">
              {timeSlots.map(slot => {
                const slotAppts = dayAppts.filter(a => a.time === slot);
                return (
                  <div key={slot} className="flex border-b last:border-b-0">
                    <div className="w-20 shrink-0 p-3 text-sm text-muted-foreground font-medium bg-muted/30 border-r">
                      {slot}
                    </div>
                    <div className="flex-1 p-2 min-h-[52px] flex gap-2 flex-wrap">
                      {slotAppts.map(appt => {
                        const pet = getPet(appt.petId);
                        const groomer = getGroomer(appt.groomerId);
                        const serviceNames = appt.serviceIds.map(id => getService(id)?.name).filter(Boolean);
                        return (
                          <div
                            key={appt.id}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-white"
                            style={{ backgroundColor: groomer?.color }}
                          >
                            <img
                              src={pet?.photo}
                              alt={pet?.name}
                              className="w-7 h-7 rounded-full object-cover border-2 border-white/30"
                              loading="lazy"
                            />
                            <div>
                              <p className="font-medium text-xs">{pet?.name} • {groomer?.name?.split(' ')[0]}</p>
                              <p className="text-[10px] text-white/80">{serviceNames[0]} {appt.duration}min</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
