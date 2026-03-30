import { NavLink, useLocation } from 'react-router-dom';
import { CalendarDays, LayoutDashboard, PawPrint, Users, Scissors, Plus, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/calendar', label: 'Calendar', icon: CalendarDays },
  { to: '/appointments', label: 'Appointments', icon: Clock },
  { to: '/pets', label: 'Pets', icon: PawPrint },
  { to: '/clients', label: 'Clients', icon: Users },
  { to: '/services', label: 'Services', icon: Scissors },
];

export default function AppSidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const location = useLocation();

  return (
    <>
      {open && (
        <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={onClose} />
      )}
      <aside
        className={cn(
          'fixed top-0 left-0 z-50 h-full w-64 bg-sidebar-background text-sidebar-foreground flex flex-col transition-transform duration-300 lg:translate-x-0 lg:static lg:z-auto',
          open ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-2xl">
            🐾
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">Paw Perfect</h1>
            <p className="text-xs text-white/60">Grooming Studio</p>
          </div>
        </div>

        <div className="px-4 mb-4">
          <NavLink to="/book" onClick={onClose}>
            <Button className="w-full bg-white/20 hover:bg-white/30 text-white border-0 gap-2">
              <Plus className="w-4 h-4" />
              New Booking
            </Button>
          </NavLink>
        </div>

        <nav className="flex-1 px-3 space-y-1">
          {navItems.map(item => {
            const isActive = location.pathname === item.to;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                )}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3">
            <img
              src="https://img.vibestack.site/s/woman%20salon%20owner%20headshot/200/200"
              alt="Admin"
              className="w-9 h-9 rounded-full object-cover"
              loading="lazy"
            />
            <div>
              <p className="text-sm font-medium">Rachel Green</p>
              <p className="text-xs text-white/50">Owner</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
