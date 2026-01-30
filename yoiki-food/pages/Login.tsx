
import React, { useState } from 'react';
import { UserRole, User } from '../types';
import { Lock, User as UserIcon, ChefHat } from 'lucide-react';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulated Authentication logic
    setTimeout(() => {
      if (username === 'owner' && password === 'owner123') {
        onLogin({ id: '1', username: 'owner', name: 'Yoiki Owner', role: UserRole.OWNER });
      } else if (username === 'karyawan' && password === 'karyawan123') {
        onLogin({ id: '2', username: 'karyawan', name: 'Yoiki Staff', role: UserRole.EMPLOYEE });
      } else {
        setError('Akses ditolak. Cek kembali kredensial Anda.');
        setIsLoading(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden">
          <div className="p-10 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-orange-600 rounded-2xl mb-6 shadow-xl shadow-orange-950/50">
              <ChefHat className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-black text-white italic tracking-tighter">YOIKI FOOD</h1>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em] mt-2">Finance Management</p>
          </div>
          
          <form onSubmit={handleSubmit} className="p-10 pt-0 space-y-6">
            {error && (
              <div className="bg-red-950/30 text-red-500 p-4 rounded-xl text-xs font-bold border border-red-900/50">
                {error}
              </div>
            )}
            
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Username</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-600">
                  <UserIcon className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="block w-full pl-12 pr-4 py-4 bg-slate-800 border border-slate-700 text-white rounded-xl focus:ring-2 focus:ring-orange-600 focus:border-orange-600 outline-none transition-all placeholder-slate-600"
                  placeholder="ID Akses"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Security Pin</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-600">
                  <Lock className="w-5 h-5" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-12 pr-4 py-4 bg-slate-800 border border-slate-700 text-white rounded-xl focus:ring-2 focus:ring-orange-600 focus:border-orange-600 outline-none transition-all placeholder-slate-600"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`
                w-full py-4 px-4 rounded-xl text-white font-black uppercase tracking-widest transition-all
                ${isLoading ? 'bg-orange-800 cursor-not-allowed opacity-50' : 'bg-orange-600 hover:bg-orange-500 shadow-lg shadow-orange-950/20'}
              `}
            >
              {isLoading ? 'Processing...' : 'Access Terminal'}
            </button>

            <div className="pt-8 text-center">
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                Protected System Terminal
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
