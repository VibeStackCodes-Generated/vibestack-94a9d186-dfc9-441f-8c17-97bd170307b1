import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, DollarSign } from 'lucide-react';
import { services } from '@/lib/data';
import { cn } from '@/lib/utils';

const categoryColors: Record<string, string> = {
  bath: 'bg-blue-100 text-blue-700',
  haircut: 'bg-purple-100 text-purple-700',
  nails: 'bg-pink-100 text-pink-700',
  teeth: 'bg-emerald-100 text-emerald-700',
  spa: 'bg-amber-100 text-amber-700',
  package: 'bg-primary/10 text-primary',
};

export default function Services() {
  const categories = ['package', 'bath', 'haircut', 'nails', 'teeth', 'spa'];

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold">Services</h1>
        <p className="text-muted-foreground text-sm mt-1">{services.length} grooming services available</p>
      </div>

      {categories.map(cat => {
        const catServices = services.filter(s => s.category === cat);
        if (catServices.length === 0) return null;
        return (
          <div key={cat}>
            <h2 className="text-lg font-semibold capitalize mb-3">
              {cat === 'package' ? '⭐ Packages' : cat === 'bath' ? '🛁 Bath & Wash' : cat === 'haircut' ? '✂️ Haircuts' : cat === 'nails' ? '💅 Nails' : cat === 'teeth' ? '🦷 Dental' : '🧴 Spa Treatments'}
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {catServices.map(service => (
                <Card key={service.id} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-4">
                      <div className="text-3xl">{service.icon}</div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-semibold">{service.name}</h3>
                          <Badge variant="secondary" className={cn('text-xs shrink-0', categoryColors[service.category])}>
                            {service.category}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{service.description}</p>
                        <div className="flex items-center gap-4 mt-3">
                          <span className="flex items-center gap-1 text-sm font-semibold text-primary">
                            <DollarSign className="w-4 h-4" />{service.price}
                          </span>
                          <span className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Clock className="w-4 h-4" />{service.duration} min
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
