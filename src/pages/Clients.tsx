import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Search, Mail, Phone, MapPin, Calendar } from 'lucide-react';
import { clients, getClientPets, getClientAppointments, getService, getGroomer } from '@/lib/data';
import type { Client } from '@/lib/data';
import StatusBadge from '@/components/StatusBadge';

export default function Clients() {
  const [search, setSearch] = useState('');
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  const filtered = clients.filter(c => {
    const q = search.toLowerCase();
    return c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold">Clients</h1>
        <p className="text-muted-foreground text-sm mt-1">{clients.length} registered clients</p>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search by name or email..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      <div className="space-y-3">
        {filtered.map(client => {
          const clientPets = getClientPets(client.id);
          const appts = getClientAppointments(client.id);
          const totalSpent = appts.filter(a => a.status === 'completed').reduce((s, a) => s + a.totalPrice, 0);
          return (
            <Card
              key={client.id}
              className="border-0 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setSelectedClient(client)}
            >
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={client.avatar} alt={client.name} />
                    <AvatarFallback>{client.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold">{client.name}</p>
                    <p className="text-sm text-muted-foreground">{client.email}</p>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {clientPets.map(pet => (
                        <span key={pet.id} className="text-xs bg-accent text-accent-foreground px-2 py-0.5 rounded-full">
                          {pet.species === 'dog' ? '🐶' : '🐱'} {pet.name}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right hidden sm:block">
                    <p className="font-semibold text-primary">${totalSpent}</p>
                    <p className="text-xs text-muted-foreground">{appts.length} visits</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Dialog open={!!selectedClient} onOpenChange={() => setSelectedClient(null)}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          {selectedClient && <ClientDetail client={selectedClient} />}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function ClientDetail({ client }: { client: Client }) {
  const clientPets = getClientPets(client.id);
  const appts = getClientAppointments(client.id).sort((a, b) => b.date.localeCompare(a.date));
  const totalSpent = appts.filter(a => a.status === 'completed').reduce((s, a) => s + a.totalPrice, 0);

  return (
    <div>
      <DialogHeader>
        <DialogTitle className="flex items-center gap-3">
          <Avatar className="w-14 h-14">
            <AvatarImage src={client.avatar} alt={client.name} />
            <AvatarFallback>{client.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-xl">{client.name}</p>
            <p className="text-sm font-normal text-muted-foreground">Client since {new Date(client.joinedDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
          </div>
        </DialogTitle>
      </DialogHeader>

      <div className="mt-4 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-muted rounded-lg p-3 text-center">
            <p className="text-lg font-bold text-primary">${totalSpent}</p>
            <p className="text-xs text-muted-foreground">Total Spent</p>
          </div>
          <div className="bg-muted rounded-lg p-3 text-center">
            <p className="text-lg font-bold">{appts.length}</p>
            <p className="text-xs text-muted-foreground">Total Visits</p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm"><Mail className="w-4 h-4 text-muted-foreground" /> {client.email}</div>
          <div className="flex items-center gap-2 text-sm"><Phone className="w-4 h-4 text-muted-foreground" /> {client.phone}</div>
          <div className="flex items-center gap-2 text-sm"><MapPin className="w-4 h-4 text-muted-foreground" /> {client.address}</div>
        </div>

        <div>
          <p className="text-sm font-medium mb-2">Pets</p>
          <div className="flex gap-3">
            {clientPets.map(pet => (
              <div key={pet.id} className="flex items-center gap-2 bg-muted rounded-lg p-2 pr-4">
                <img src={pet.photo} alt={pet.name} className="w-10 h-10 rounded-lg object-cover" loading="lazy" />
                <div>
                  <p className="text-sm font-medium">{pet.name}</p>
                  <p className="text-xs text-muted-foreground">{pet.breed}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-medium mb-2">Appointment History</p>
          <div className="space-y-2">
            {appts.slice(0, 6).map(a => {
              const groomer = getGroomer(a.groomerId);
              const serviceNames = a.serviceIds.map(id => getService(id)?.name).filter(Boolean);
              const d = new Date(a.date + 'T00:00:00');
              return (
                <div key={a.id} className="flex items-center gap-3 text-sm border rounded-lg p-2">
                  <div className="w-1 h-8 rounded-full" style={{ backgroundColor: groomer?.color }} />
                  <div className="flex-1">
                    <p className="font-medium">{d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} at {a.time}</p>
                    <p className="text-xs text-muted-foreground">{serviceNames.join(', ')}</p>
                  </div>
                  <StatusBadge status={a.status} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
