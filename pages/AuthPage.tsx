
import React, { useState, useEffect, useMemo } from 'react';
import { User, Language, DISTRICTS, LOCATIONS_MOCK, UserRole } from '../types';
import { translations } from '../i18n';

interface AuthPageProps {
  onLogin: (user: User) => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLogin }) => {
  const [isSignup, setIsSignup] = useState(false);
  const [lang, setLang] = useState<Language>('en');
  const [portal, setPortal] = useState<UserRole>('USER');
  
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [district, setDistrict] = useState(DISTRICTS[0]);
  const [city, setCity] = useState('');
  const [village, setVillage] = useState('');
  const [address, setAddress] = useState('');

  const MAIN_ADMIN_ID = "MainAdmin";
  const SUB_ADMIN_ID = "SubAdmin";

  const districtData = useMemo(() => {
    if (!district || district === 'All') return null;
    return LOCATIONS_MOCK[district] || null;
  }, [district]);

  const cities = useMemo(() => {
    return districtData ? Object.keys(districtData) : [];
  }, [districtData]);

  const villages = useMemo(() => {
    if (districtData && city && districtData[city]) {
      return districtData[city];
    }
    return [];
  }, [districtData, city]);

  useEffect(() => {
    if (cities.length > 0) {
      if (!cities.includes(city)) setCity(cities[0]);
    } else {
      setCity('');
    }
  }, [cities]);

  useEffect(() => {
    if (villages.length > 0) {
      if (!villages.includes(village)) setVillage(villages[0]);
    } else {
      setVillage('');
    }
  }, [villages]);

  useEffect(() => {
    if (portal !== 'USER') setLang('en');
    setUsername('');
    setPassword('');
    setEmail('');
    
    if (portal === 'MAIN_ADMIN') {
      setDistrict('All');
    } else {
      setDistrict(DISTRICTS[0]);
    }
  }, [portal]);

  const t = translations[lang];

  const handleClearSystem = () => {
    if (confirm("MASTER SYSTEM RESET: This will wipe all local data including reports and users. Continue?")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const inputUser = username.trim().toLowerCase();
    
    if (portal === 'MAIN_ADMIN') {
      if (inputUser === 'mainadmin' && password === 'admin@123') {
        onLogin({ username: MAIN_ADMIN_ID, role: 'MAIN_ADMIN', district: 'All', language: 'en' });
      } else {
        alert(`MainAdmin Authentication Failed.\nRequired User: mainadmin\nRequired Pass: admin@123`);
      }
    } else if (portal === 'SUB_ADMIN') {
      if (inputUser === 'subadmin' && password === 'subadmin@123') {
        onLogin({ username: SUB_ADMIN_ID, role: 'SUB_ADMIN', district, language: 'en' });
      } else {
        alert(`SubAdmin Authentication Failed.\nRequired User: subadmin\nRequired Pass: subadmin@123`);
      }
    } else {
      if (!username || !password) return;
      onLogin({ username, role: 'USER', district, city, village, address, email, language: lang });
    }
  };

  const getTheme = () => {
    switch(portal) {
      case 'MAIN_ADMIN': return 'from-slate-950 via-indigo-950 to-black';
      case 'SUB_ADMIN': return 'from-blue-900 via-indigo-900 to-slate-950';
      default: return 'from-emerald-600 via-teal-700 to-cyan-800';
    }
  };

  const getHeroImage = () => {
    switch(portal) {
      case 'MAIN_ADMIN': return 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=100&w=2400&auto=format&fit=crop';
      case 'SUB_ADMIN': return 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=100&w=2400&auto=format&fit=crop';
      default: return 'https://images.unsplash.com/photo-1541830105151-24959146522c?q=100&w=2400&auto=format&fit=crop';
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 bg-gradient-to-br transition-all duration-1000 ${getTheme()} relative overflow-hidden`}>
      
      {/* Portal Switcher */}
      <div className="fixed left-4 lg:left-12 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4 bg-black/40 backdrop-blur-3xl p-3 rounded-[3rem] border border-white/10 shadow-2xl">
        {(['USER', 'SUB_ADMIN', 'MAIN_ADMIN'] as UserRole[]).map(r => (
          <button 
            key={r}
            onClick={() => { setPortal(r); setIsSignup(false); }}
            className={`w-14 h-40 lg:w-16 lg:h-48 rounded-[2rem] flex items-center justify-center transition-all group relative ${portal === r ? 'bg-white text-black shadow-2xl scale-105' : 'text-white/40 hover:text-white hover:bg-white/5'}`}
          >
            <span className="[writing-mode:vertical-lr] rotate-180 text-[10px] lg:text-[11px] font-black uppercase tracking-[0.3em] whitespace-nowrap">
              {r === 'USER' ? 'Citizens' : r.replace('_', ' ')}
            </span>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-[5rem] shadow-[0_100px_200px_-50px_rgba(0,0,0,1)] overflow-hidden max-w-7xl w-full flex flex-col md:flex-row min-h-[900px] border border-white/20 ml-0 lg:ml-20">
        
        {/* Sidebar */}
        <div className={`p-16 lg:p-24 md:w-2/5 text-white flex flex-col justify-between relative overflow-hidden transition-all duration-1000 group`}>
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-[10s] group-hover:scale-110"
            style={{ backgroundImage: `url(${getHeroImage()})` }}
          />
          <div className={`absolute inset-0 bg-gradient-to-br ${getTheme()} opacity-90`} />
          <div className="relative z-10">
            <h1 className="text-6xl lg:text-8xl font-black mb-6 tracking-tighter uppercase leading-none drop-shadow-2xl">{t.title}</h1>
            <p className="text-white text-xl font-bold italic leading-tight opacity-90">{t.subtitle}</p>
          </div>
          
          <div className="bg-black/40 p-10 rounded-[3.5rem] border border-white/10 backdrop-blur-3xl relative z-10 shadow-2xl">
             <p className="text-[12px] font-black uppercase tracking-[0.7em] text-indigo-400 mb-2">Portal Access</p>
             <p className="text-3xl font-black tracking-tighter text-white mb-6 leading-none">{portal.replace('_', ' ')}</p>
             {portal !== 'USER' && (
               <div className="pt-6 border-t border-white/10 space-y-4">
                 <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white/5 p-4 rounded-3xl border border-white/5">
                      <p className="text-[10px] text-white/30 uppercase font-black mb-1">User</p>
                      <code className="text-xs font-bold text-white/80">{portal === 'MAIN_ADMIN' ? 'mainadmin' : 'subadmin'}</code>
                    </div>
                    <div className="bg-white/5 p-4 rounded-3xl border border-white/5">
                      <p className="text-[10px] text-white/30 uppercase font-black mb-1">Pass</p>
                      <code className="text-xs font-bold text-white/80">{portal === 'MAIN_ADMIN' ? 'admin@123' : 'subadmin@123'}</code>
                    </div>
                 </div>
               </div>
             )}
          </div>
        </div>

        {/* Form Container */}
        <div className="p-16 lg:p-24 md:w-3/5 flex flex-col justify-center bg-white overflow-y-auto max-h-[95vh] relative scrollbar-hide">
          <div className="mb-12">
            <h2 className="text-7xl lg:text-8xl font-black text-slate-900 mb-6 tracking-tighter">
              {isSignup ? t.signup : t.login}
            </h2>
            <div className="flex items-center gap-2 bg-slate-50 w-fit px-6 py-2 rounded-full border border-slate-200">
              <span className={`w-3 h-3 rounded-full animate-pulse ${portal === 'USER' ? 'bg-emerald-500' : 'bg-blue-600'}`}></span>
              <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">{portal.replace('_', ' ')} Hub</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="group">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 px-4">{t.username}</label>
                <input 
                  type="text" required placeholder="User Identifier"
                  className="w-full px-8 py-5 bg-slate-50 border-2 border-transparent focus:border-indigo-600 rounded-3xl outline-none font-bold text-slate-950 transition-all text-lg"
                  value={username} onChange={(e) => setUsername(e.target.value)}
                />
              </div>
              <div className="group">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 px-4">{t.password}</label>
                <input 
                  type="password" required placeholder="••••••••"
                  className="w-full px-8 py-5 bg-slate-50 border-2 border-transparent focus:border-indigo-600 rounded-3xl outline-none font-bold text-slate-950 transition-all text-lg"
                  value={password} onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {isSignup && portal === 'USER' && (
              <div className="group animate-in fade-in slide-in-from-top-4">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 px-4">Email (Optional)</label>
                <input 
                  type="email" placeholder="example@governance.gov"
                  className="w-full px-8 py-5 bg-slate-50 border-2 border-transparent focus:border-indigo-600 rounded-3xl outline-none font-bold text-slate-950 transition-all text-lg"
                  value={email} onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            )}

            <div className="space-y-6 pt-4">
              <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.4em] border-b border-slate-100 pb-2">Geographic Node</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 px-2">{t.district}</label>
                  <select 
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-indigo-600 rounded-2xl font-bold text-xs appearance-none cursor-pointer"
                    value={district} onChange={(e) => setDistrict(e.target.value)}
                  >
                    {portal === 'MAIN_ADMIN' && <option value="All">All Regions</option>}
                    {DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                {portal === 'USER' && (
                  <>
                    <div>
                      <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 px-2">{t.city}</label>
                      <select 
                        className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-indigo-600 rounded-2xl font-bold text-xs appearance-none cursor-pointer"
                        value={city} onChange={(e) => setCity(e.target.value)}
                      >
                        {cities.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 px-2">{t.village}</label>
                      <select 
                        className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-indigo-600 rounded-2xl font-bold text-xs appearance-none cursor-pointer"
                        value={village} onChange={(e) => setVillage(e.target.value)}
                      >
                        {villages.map(v => <option key={v} value={v}>{v}</option>)}
                      </select>
                    </div>
                  </>
                )}
              </div>
            </div>

            {isSignup && portal === 'USER' && (
              <div className="animate-in fade-in slide-in-from-top-4">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 px-4">{t.address}</label>
                <textarea 
                  required placeholder="House no, Street name, Landmark..."
                  className="w-full px-8 py-5 bg-slate-50 border-2 border-transparent focus:border-indigo-600 rounded-3xl outline-none font-bold text-slate-950 resize-none transition-all text-lg"
                  rows={2}
                  value={address} onChange={(e) => setAddress(e.target.value)}
                />
              </div>
            )}

            <div className="pt-8">
              <button 
                type="submit"
                className={`w-full text-white font-black py-6 rounded-[3rem] shadow-2xl transition-all active:scale-95 uppercase tracking-[0.6em] text-sm bg-gradient-to-r ${getTheme()} hover:brightness-110`}
              >
                {isSignup ? t.signup : t.login}
              </button>
            </div>
          </form>

          {portal === 'USER' && (
            <div className="mt-12 text-center">
              <button 
                onClick={() => setIsSignup(!isSignup)} 
                className="text-indigo-600 font-black hover:text-indigo-950 transition-colors uppercase tracking-[0.3em] text-[10px] border-b-2 border-indigo-100 pb-1"
              >
                {isSignup ? "Already registered? Login" : "No account? Create profile"}
              </button>
            </div>
          )}

          <button onClick={handleClearSystem} className="mt-12 text-[9px] font-black text-slate-300 uppercase tracking-widest hover:text-rose-500 transition-colors">
            Reset Platform Cache
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
