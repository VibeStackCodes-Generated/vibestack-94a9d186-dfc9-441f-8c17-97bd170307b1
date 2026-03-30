import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { ArrowLeft, ArrowRight, Check, CalendarDays, Clock } from 'lucide-react';
import { clients, pets, services, groomers, getClientPets } from '@/lib/data';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const steps = ['Client & Pet', 'Services', 'Groomer & Time', 'Confirm'];

const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00',
];

export default function BookAppointment() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [clientId, setClientId] = useState('');
  const [petId, setPetId] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [groomerId, setGroomerId] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');

  const clientPets = clientId ? getClientPets(clientId) : [];
  const selectedServiceObjects = services.filter(s => selectedServices.includes(s.id));
  const totalPrice = selectedServiceObjects.reduce((sum, s) => sum + s.price, 0);
  const totalDuration = selectedServiceObjects.reduce((sum, s) => sum + s.duration, 0);

  const canNext = () => {
    if (step === 0) return clientId && petId;
    if (step === 1) return selectedServices.length > 0;
    if (step === 2) return groomerId && date && time;
    return true;
  };

  const handleBook = () => {
    toast.success('Appointment booked successfully!', {
      description: `${pets.find(p => p.id === petId)?.name} is all set for ${new Date(date + 'T00:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric' })} at ${time}`,
    });
    navigate('/');
  };

  const toggleService = (id: string) => {
    setSelectedServices(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const selectedPet = pets.find(p => p.id === petId);
  const selectedClient = clients.find(c => c.id === clientId);
  const selectedGroomer = groomers.find(g => g.id === groomerId);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold">New Booking</h1>
          <p className="text-muted-foreground text-sm">Step {step + 1} of {steps.length}</p>
        </div>
      </div>

      <div className="flex gap-2">
        {steps.map((s, i) => (
          <div key={s} className="flex-1">
            <div
              className={cn(
                'h-1.5 rounded-full transition-colors',
                i <= step ? 'bg-primary' : 'bg-muted'
              )}
            />
            <p className={cn(
              'text-xs mt-1 hidden sm:block',
              i <= step ? 'text-primary font-medium' : 'text-muted-foreground'
            )}>{s}</p>
          </div>
        ))}
      </div>

      {step === 0 && (
        <Card className="border-0 shadow-sm">
          <CardHeader><CardTitle>Select Client & Pet</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Client</Label>
              <Select value={clientId} onValueChange={(v) => { setClientId(v); setPetId(''); }}>
                <SelectTrigger><SelectValue placeholder="Choose a client" /></SelectTrigger>
                <SelectContent>
                  {clients.map(c => (
                    <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {clientId && (
              <div>
                <Label>Pet</Label>
                <div className="grid grid-cols-2 gap-3 mt-2">
                  {clientPets.map(pet => (
                    <div
                      key={pet.id}
                      onClick={() => setPetId(pet.id)}
                      className={cn(
                        'flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all',
                        petId === pet.id ? 'border-primary bg-primary/5' : 'border-transparent bg-muted hover:border-primary/30'
                      )}
                    >
                      <img src={pet.photo} alt={pet.name} className="w-12 h-12 rounded-lg object-cover" loading="lazy" />
                      <div>
                        <p className="font-medium text-sm">{pet.name}</p>
                        <p className="text-xs text-muted-foreground">{pet.breed}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {step === 1 && (
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle>Select Services</CardTitle>
            {selectedServices.length > 0 && (
              <p className="text-sm text-muted-foreground">
                {selectedServices.length} selected • ${totalPrice} • {totalDuration} min
              </p>
            )}
          </CardHeader>
          <CardContent className="space-y-3">
            {services.map(service => (
              <div
                key={service.id}
                onClick={() => toggleService(service.id)}
                className={cn(
                  'flex items-center gap-4 p-3 rounded-xl border-2 cursor-pointer transition-all',
                  selectedServices.includes(service.id)
                    ? 'border-primary bg-primary/5'
                    : 'border-transparent bg-muted hover:border-primary/30'
                )}
              >
                <Checkbox checked={selectedServices.includes(service.id)} />
                <span className="text-2xl">{service.icon}</span>
                <div className="flex-1">
                  <p className="font-medium text-sm">{service.name}</p>
                  <p className="text-xs text-muted-foreground">{service.description}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-primary text-sm">${service.price}</p>
                  <p className="text-xs text-muted-foreground">{service.duration}min</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <Card className="border-0 shadow-sm">
          <CardHeader><CardTitle>Choose Groomer & Time</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Groomer</Label>
              <div className="grid grid-cols-2 gap-3 mt-2">
                {groomers.map(g => (
                  <div
                    key={g.id}
                    onClick={() => setGroomerId(g.id)}
                    className={cn(
                      'flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all',
                      groomerId === g.id ? 'border-primary bg-primary/5' : 'border-transparent bg-muted hover:border-primary/30'
                    )}
                  >
                    <img src={g.avatar} alt={g.name} className="w-10 h-10 rounded-full object-cover" loading="lazy" />
                    <div>
                      <p className="font-medium text-sm">{g.name}</p>
                      <p className="text-xs text-muted-foreground">{g.specialties[0]}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Label>Date</Label>
              <Input type="date" value={date} onChange={e => setDate(e.target.value)} className="mt-1" />
            </div>

            <div>
              <Label>Time</Label>
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 mt-2">
                {timeSlots.map(slot => (
                  <Button
                    key={slot}
                    variant={time === slot ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setTime(slot)}
                    className="text-xs"
                  >
                    {slot}
                  </Button>
                ))}
              </div>
            </div>

            <div>
              <Label>Notes (optional)</Label>
              <Textarea
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="Any special instructions..."
                className="mt-1"
              />
            </div>
          </CardContent>
        </Card>
      )}

      {step === 3 && (
        <Card className="border-0 shadow-sm">
          <CardHeader><CardTitle>Confirm Booking</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4 bg-muted rounded-xl p-4">
              <img src={selectedPet?.photo} alt={selectedPet?.name} className="w-16 h-16 rounded-xl object-cover" loading="lazy" />
              <div>
                <p className="font-semibold text-lg">{selectedPet?.name}</p>
                <p className="text-sm text-muted-foreground">{selectedPet?.breed} • {selectedClient?.name}</p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium">Services</p>
              {selectedServiceObjects.map(s => (
                <div key={s.id} className="flex justify-between text-sm">
                  <span>{s.icon} {s.name}</span>
                  <span className="font-medium">${s.price}</span>
                </div>
              ))}
              <div className="border-t pt-2 flex justify-between font-semibold">
                <span>Total</span>
                <span className="text-primary">${totalPrice}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-muted rounded-lg p-3">
                <div className="flex items-center gap-2 text-sm">
                  <CalendarDays className="w-4 h-4 text-primary" />
                  <span>{new Date(date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
                </div>
              </div>
              <div className="bg-muted rounded-lg p-3">
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>{time} • {totalDuration} min</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-muted rounded-lg p-3">
              <img src={selectedGroomer?.avatar} alt={selectedGroomer?.name} className="w-10 h-10 rounded-full object-cover" loading="lazy" />
              <div>
                <p className="text-sm font-medium">{selectedGroomer?.name}</p>
                <p className="text-xs text-muted-foreground">{selectedGroomer?.specialties.join(', ')}</p>
              </div>
            </div>

            {notes && (
              <div className="bg-amber-50 rounded-lg p-3">
                <p className="text-sm text-amber-700">📝 {notes}</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={() => setStep(s => s - 1)}
          disabled={step === 0}
          className="gap-2"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </Button>
        {step < 3 ? (
          <Button
            onClick={() => setStep(s => s + 1)}
            disabled={!canNext()}
            className="gap-2"
          >
            Next <ArrowRight className="w-4 h-4" />
          </Button>
        ) : (
          <Button onClick={handleBook} className="gap-2 bg-primary hover:bg-primary/90">
            <Check className="w-4 h-4" /> Confirm Booking
          </Button>
        )}
      </div>
    </div>
  );
}
