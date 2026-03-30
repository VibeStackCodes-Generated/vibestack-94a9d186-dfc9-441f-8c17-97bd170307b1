import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Search, PawPrint, Weight, Calendar } from 'lucide-react';
import { pets, getClient, getPetAppointments, getService, getGroomer } from '@/lib/data';
import type { Pet } from '@/lib/data';
import StatusBadge from '@/components/StatusBadge';

export default function Pets() {
  const [search, setSearch] = useState('');
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);

  const filtered = pets.filter(p => {
    const q = search.toLowerCase();
    return p.name.toLowerCase().includes(q) || p.breed.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h1 className="text-2xl font-bold">Pets</h1>
        <p className="text-muted-foreground text-sm mt-1">{pets.length} furry friends in the system</p>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search by name or breed..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map(pet => {
          const owner = getClient(pet.ownerId);
          return (
            <Card
              key={pet.id}
              className="border-0 shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
              onClick={() => setSelectedPet(pet)}
            >
              <CardContent className="p-0">
                <div className="relative">
                  <img
                    src={pet.photo}
                    alt={pet.name}
                    className="w-full h-48 object-cover rounded-t-xl"
                    loading="lazy"
                  />
                  <Badge className="absolute top-3 right-3 bg-white/90 text-foreground hover:bg-white/90 text-xs">
                    {pet.species === 'dog' ? '🐶' : '🐱'} {pet.species}
                  </Badge>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">{pet.name}</h3>
                  <p className="text-sm text-muted-foreground">{pet.breed}</p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Weight className="w-3 h-3" /> {pet.weight} lbs</span>
                    <span>{pet.age} yrs</span>
                    <span>{pet.coatType.split(',')[0]}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">Owner: {owner?.name}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Dialog open={!!selectedPet} onOpenChange={() => setSelectedPet(null)}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          {selectedPet && <PetDetail pet={selectedPet} />}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function PetDetail({ pet }: { pet: Pet }) {
  const owner = getClient(pet.ownerId);
  const appts = getPetAppointments(pet.id).sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div>
      <DialogHeader>
        <DialogTitle className="flex items-center gap-3">
          <img src={pet.photo} alt={pet.name} className="w-14 h-14 rounded-xl object-cover" loading="lazy" />
          <div>
            <p className="text-xl">{pet.name}</p>
            <p className="text-sm font-normal text-muted-foreground">{pet.breed}</p>
          </div>
        </DialogTitle>
      </DialogHeader>

      <div className="mt-4 space-y-4">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-muted rounded-lg p-3 text-center">
            <p className="text-lg font-bold">{pet.weight}</p>
            <p className="text-xs text-muted-foreground">lbs</p>
          </div>
          <div className="bg-muted rounded-lg p-3 text-center">
            <p className="text-lg font-bold">{pet.age}</p>
            <p className="text-xs text-muted-foreground">years</p>
          </div>
          <div className="bg-muted rounded-lg p-3 text-center">
            <p className="text-lg font-bold">{appts.length}</p>
            <p className="text-xs text-muted-foreground">visits</p>
          </div>
        </div>

        <div>
          <p className="text-sm font-medium mb-1">Coat Type</p>
          <p className="text-sm text-muted-foreground">{pet.coatType}</p>
        </div>

        <div>
          <p className="text-sm font-medium mb-1">Owner</p>
          <p className="text-sm text-muted-foreground">{owner?.name} • {owner?.phone}</p>
        </div>

        {pet.notes && (
          <div>
            <p className="text-sm font-medium mb-1">📝 Notes</p>
            <p className="text-sm text-muted-foreground bg-muted p-2 rounded">{pet.notes}</p>
          </div>
        )}

        {pet.behaviorNotes && (
          <div>
            <p className="text-sm font-medium mb-1">⚠️ Behavior Notes</p>
            <p className="text-sm text-amber-700 bg-amber-50 p-2 rounded">{pet.behaviorNotes}</p>
          </div>
        )}

        <div>
          <p className="text-sm font-medium mb-2">Grooming History</p>
          <div className="space-y-2">
            {appts.slice(0, 5).map(a => {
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
