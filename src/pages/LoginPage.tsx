import { useNavigate } from 'react-router-dom';
import { Bike, User, Truck } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

export default function LoginPage() {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);

  const handleLogin = (role: 'passenger' | 'driver') => {
    login(role);
    navigate(role === 'driver' ? '/driver' : '/');
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <Bike size={48} className="mx-auto text-[#F97316] mb-3" />
          <h1 className="text-3xl font-bold text-white">RideBénin</h1>
          <p className="text-gray-400 mt-2">Le Zémidjan connecté de Cotonou</p>
        </div>

        <div className="space-y-4">
          <p className="text-center text-gray-400 text-sm">Choisissez votre profil pour continuer</p>

          <button onClick={() => handleLogin('passenger')}
            className="w-full bg-[#F97316] text-white p-5 rounded-2xl flex items-center gap-4 hover:bg-[#ea6a08] transition-colors group">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center group-hover:bg-white/30 transition-colors">
              <User size={24} />
            </div>
            <div className="text-left">
              <p className="font-bold text-lg">Je suis Passager</p>
              <p className="text-white/70 text-sm">Commander un Zémidjan rapidement</p>
            </div>
          </button>

          <button onClick={() => handleLogin('driver')}
            className="w-full bg-gray-700 text-white p-5 rounded-2xl flex items-center gap-4 hover:bg-gray-600 transition-colors border border-gray-600 group">
            <div className="w-12 h-12 bg-[#F97316]/20 rounded-xl flex items-center justify-center group-hover:bg-[#F97316]/30 transition-colors">
              <Truck size={24} className="text-[#F97316]" />
            </div>
            <div className="text-left">
              <p className="font-bold text-lg">Je suis Conducteur</p>
              <p className="text-gray-400 text-sm">Gérer mes courses et mes gains</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
