import { Link, useLocation } from 'react-router-dom';
import { Bike, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuthStore } from '../store/authStore';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { user } = useAuthStore();

  const links = user?.role === 'driver'
    ? [{ to: '/driver', label: 'Tableau de bord' }, { to: '/history', label: 'Historique' }]
    : [{ to: '/', label: 'Commander' }, { to: '/history', label: 'Mes courses' }];

  return (
    <nav className="bg-gray-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2">
          <Bike className="text-[#F97316]" size={28} />
          <span className="text-xl font-bold">Ride<span className="text-[#F97316]">Bénin</span></span>
        </Link>
        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className={`font-medium transition-colors ${location.pathname === l.to ? 'text-[#F97316]' : 'text-gray-300 hover:text-white'}`}>
              {l.label}
            </Link>
          ))}
          <div className="bg-[#F97316]/20 px-3 py-1 rounded-full text-sm font-medium text-[#F97316]">{user?.name}</div>
        </div>
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-gray-800 px-4 py-4 flex flex-col gap-3">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="text-gray-200 font-medium py-1">{l.label}</Link>
          ))}
        </div>
      )}
    </nav>
  );
}
