import { Link } from 'react-router-dom';
import { Car, Phone, Mail, MapPin, Heart } from 'lucide-react';

const PRIMARY = '#F97316';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: PRIMARY }}>
              <Car size={16} className="text-white" />
            </div>
            <span className="text-white font-extrabold text-base">Ride<span style={{ color: PRIMARY }}>Bénin</span></span>
          </div>
          <p className="text-sm leading-relaxed">La solution de transport à la demande pour se déplacer facilement dans les villes du Bénin.</p>
        </div>

        <div>
          <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">Passagers</h4>
          <ul className="space-y-2 text-sm">
            {[{ to: '/', l: 'Réserver un trajet' }, { to: '/tracking', l: 'Suivi en temps réel' }, { to: '/history', l: 'Historique des trajets' }].map(({ to, l }) => (
              <li key={l}><Link to={to} className="hover:text-white transition-colors">{l}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">Conducteurs</h4>
          <ul className="space-y-2 text-sm">
            {[{ to: '/driver', l: 'Espace conducteur' }, { to: '/login', l: 'Devenir conducteur' }, { to: '/driver', l: 'Mes gains' }].map(({ to, l }) => (
              <li key={l}><Link to={to} className="hover:text-white transition-colors">{l}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2"><MapPin size={14} className="mt-0.5 shrink-0" style={{ color: PRIMARY }} /><span>Cotonou, Bénin</span></li>
            <li className="flex items-center gap-2"><Phone size={14} style={{ color: PRIMARY }} /><span>+229 21 30 22 00</span></li>
            <li className="flex items-center gap-2"><Mail size={14} style={{ color: PRIMARY }} /><span>contact@ridebenin.bj</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs">
          <p>© 2026 RideBénin. Tous droits réservés.</p>
          <p className="flex items-center gap-1">Fait avec <Heart size={10} fill={PRIMARY} style={{ color: PRIMARY }} /> au Bénin</p>
        </div>
      </div>
    </footer>
  );
}
