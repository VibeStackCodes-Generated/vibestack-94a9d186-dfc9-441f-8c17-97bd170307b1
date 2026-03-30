import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Search } from 'lucide-react';
import StatusBadge from '@/components/StatusBadge';
import { appointments, getPet, getClient, getGroomer, getService } from '@/lib/data';

export default function Appointments() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = appointments
    .filter(a => {
      if (statusFilter !== 'all' && a.status !== statusFilter) return false;
      if (search) {
        const pet = getPet(a.petId);
        const client = getClient(a.clientId);
        const q = search.toLowerCase();
        return pet?.name.toLowerCase().includes(q) || client?.name.toLowerCase().includes(q);
      }
      return true;
    })
    .sort((a, b) => {
      const dateCompare = b.date.localeCompare(a.date);
      if (dateCompare !== 0) return dateCompare;
      return a.time.localeCompare(b.time);
    });

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Appointments</h1>
          <p className="text-muted-foreground text-sm mt-1">{filtered.length} total appointments</p>
        </div>
        <Link to="/book">
          <Button className="gap-2"><Plus className="w-4 h-4" /> New Booking</Button>
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by pet or client name..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-44">
            <SelectValue placeholder="All Statuses" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="confirmed">Confirmed</SelectItem>
            <SelectItem value="in-progress">In Progress</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3">
        {filtered.map(appt => {
          const pet = getPet(appt.petId);
          const client = getClient(appt.clientId);
          const groomer = getGroomer(appt.groomerId);
          const serviceNames = appt.serviceIds.map(id => getService(id)?.name).filter(Boolean);
          const apptDate = new Date(appt.date + 'T00:00:00');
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
                    className="w-12 h-12 rounded-lg object-cover shrink-0 hidden sm:block"
                    loading="lazy"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 flex-wrap">
                      <div>
                        <p className="font-semibold">{pet?.name} <span className="text-muted-foreground font-normal text-sm">({pet?.breed})</span></p>
                        <p className="text-sm text-muted-foreground">{client?.name}</p>
                      </div>
                      <StatusBadge status={appt.status} />
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-sm">
                      <span className="font-medium">
                        {apptDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </span>
                      <span className="text-primary font-medium">{appt.time}</span>
                      <span className="text-muted-foreground">{appt.duration} min</span>
                      <span className="text-muted-foreground">{groomer?.name}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{serviceNames.join(' • ')}</p>
                  </div>
                  <p className="font-semibold text-primary shrink-0">${appt.totalPrice}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <p className="text-4xl mb-3">🐾</p>
            <p>No appointments found</p>
          </div>
        )}
      </div>
    </div>
  );
}
