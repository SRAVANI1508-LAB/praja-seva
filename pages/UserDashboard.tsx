
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, ProblemReport, CATEGORIES, ProblemStatus } from '../types';
import { translations } from '../i18n';

interface UserDashboardProps {
  user: User;
  reports: ProblemReport[];
  onLogout: () => void;
  onUpdateFeedback?: (id: string, feedback: string) => void;
}

const UserDashboard: React.FC<UserDashboardProps> = ({ user, reports, onLogout, onUpdateFeedback }) => {
  const navigate = useNavigate();
  const t = translations[user.language];
  const [expandedReport, setExpandedReport] = useState<string | null>(null);
  const [feedbackInput, setFeedbackInput] = useState<Record<string, string>>({});
  
  const myReports = reports.filter(r => r.userId === user.username);

  const getStatusColor = (status: ProblemStatus) => {
    switch(status) {
      case 'COMPLETED': return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
      case 'IN_PROCESS': return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
      default: return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
    }
  };

  const handleFeedbackSubmit = (id: string) => {
    if (onUpdateFeedback && feedbackInput[id]) {
      onUpdateFeedback(id, feedbackInput[id]);
      alert("Feedback recorded! Thank you for your response.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-24 text-slate-900">
      {/* Premium Navigation */}
      <nav className="bg-white/90 backdrop-blur-xl border-b border-slate-200/60 py-4 px-6 sticky top-0 z-50 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-4">
           <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-2xl text-white shadow-lg shadow-indigo-600/20">🏛️</div>
           <div>
             <h1 className="text-lg font-bold tracking-tight">{t.title}</h1>
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{user.district} Node</p>
           </div>
        </div>
        <div className="flex items-center gap-5">
          <div className="hidden sm:block text-right">
             <p className="text-xs font-bold">{user.username}</p>
             <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{user.city}</p>
          </div>
          <button onClick={onLogout} className="bg-slate-100 hover:bg-rose-50 hover:text-rose-500 px-5 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all">
            Logout
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-4 md:p-8">
        
        {/* Beautiful Hero Quote Section with Ultra-Clarity */}
        <section className="relative h-[350px] mb-12 rounded-[3.5rem] overflow-hidden shadow-2xl border-4 border-white">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=95&w=2000&auto=format&fit=crop)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-900/50 to-transparent" />
          <div className="relative h-full flex flex-col justify-center px-12 text-white">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-none mb-4 italic uppercase drop-shadow-2xl">
              "CITIZEN POWER"
            </h2>
            <p className="text-2xl md:text-3xl font-bold tracking-[0.3em] opacity-90 uppercase drop-shadow-xl">
              PRECISION GOVERNANCE.
            </p>
            <div className="mt-8 flex gap-4">
               <div className="w-16 h-2 bg-indigo-500 rounded-full shadow-lg shadow-indigo-500/50"></div>
               <div className="w-4 h-2 bg-white/40 rounded-full"></div>
               <div className="w-4 h-2 bg-white/40 rounded-full"></div>
            </div>
          </div>
        </section>

        {/* Visual Category Section */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-10 px-2">
             <span className="w-3 h-10 bg-indigo-600 rounded-full shadow-lg shadow-indigo-200"></span>
             <div>
               <h2 className="text-3xl font-black tracking-tight uppercase text-slate-800 tracking-[0.2em]">{t.reportIssue}</h2>
               <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Select a high-priority sector below</p>
             </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {CATEGORIES.map(cat => (
              <button 
                key={cat.id} 
                onClick={() => navigate(`/report/${cat.id}`)}
                className="group relative h-72 rounded-[3rem] overflow-hidden shadow-xl hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] hover:-translate-y-3 transition-all duration-700 text-left border-4 border-white"
              >
                {/* Ultra High Clarity Background Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                  style={{ backgroundImage: `url(${cat.image})` }}
                />
                {/* Intelligent Deep Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent group-hover:from-indigo-950/90 transition-all duration-500" />
                
                {/* Content Overlay */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <span className="inline-block px-5 py-2 bg-white/10 backdrop-blur-xl rounded-full text-[10px] font-black text-white uppercase tracking-widest mb-4 border border-white/20 shadow-xl">
                        {cat.name} Sector
                      </span>
                      <h3 className="text-white font-black text-3xl leading-tight drop-shadow-2xl uppercase tracking-tighter group-hover:text-indigo-200 transition-colors">
                        {user.language === 'te' ? cat.nameTe : cat.name}
                      </h3>
                      <p className="text-white/70 text-sm font-medium tracking-tight mt-2 line-clamp-2 group-hover:text-white transition-colors">
                        {cat.desc}
                      </p>
                    </div>
                    <div className="w-14 h-14 shrink-0 rounded-2xl bg-white/10 backdrop-blur-xl flex items-center justify-center text-white border border-white/20 group-hover:bg-white group-hover:text-indigo-600 transition-all shadow-2xl group-hover:rotate-12 ml-4">
                      <span className="text-3xl font-bold">→</span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* My Reports Timeline */}
        <section>
          <div className="flex items-center gap-4 mb-10 px-2">
             <span className="w-3 h-10 bg-rose-500 rounded-full shadow-lg shadow-rose-200"></span>
             <div>
               <h3 className="text-3xl font-black tracking-tight uppercase text-slate-800 tracking-[0.2em]">{t.myReports}</h3>
               <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Track your active cases in real-time</p>
             </div>
          </div>
          
          {myReports.length === 0 ? (
            <div className="py-24 bg-white rounded-[3.5rem] text-center border-4 border-dashed border-slate-100 shadow-inner flex flex-col items-center">
               <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center text-5xl mb-6 shadow-xl animate-bounce">📬</div>
               <p className="text-slate-400 font-black uppercase tracking-[0.4em] text-sm">Dashboard clear of active reports</p>
            </div>
          ) : (
            <div className="space-y-8">
              {myReports.sort((a,b) => b.timestamp - a.timestamp).map(report => (
                <div key={report.id} className={`bg-white rounded-[3rem] border-4 overflow-hidden transition-all duration-300 ${report.isUrgent ? 'border-rose-100 shadow-[0_20px_40px_rgba(255,0,0,0.05)]' : 'border-white shadow-lg hover:shadow-2xl'}`}>
                  <div className="p-8 flex flex-col md:flex-row gap-8 items-center">
                    <div className="text-6xl w-28 h-28 flex items-center justify-center bg-slate-50 rounded-[2.5rem] border border-slate-100 shadow-inner group overflow-hidden relative">
                      <div className="absolute inset-0 bg-cover bg-center opacity-20 scale-150 grayscale" style={{ backgroundImage: `url(${CATEGORIES.find(c => c.id === report.category)?.image})` }} />
                      <span className="relative z-10">{CATEGORIES.find(c => c.id === report.category)?.icon}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <span className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border-2 shadow-sm ${getStatusColor(report.status)}`}>
                          {report.status}
                        </span>
                        {report.isUrgent && <span className="px-5 py-2 bg-rose-600 text-white rounded-full text-[10px] font-black uppercase tracking-widest animate-pulse shadow-xl shadow-rose-200">Urgent P1</span>}
                        {report.adminReply && <span className="px-5 py-2 bg-indigo-600 text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl shadow-indigo-200">Official Reply</span>}
                      </div>
                      <h4 className="text-3xl font-black text-slate-900 tracking-tighter line-clamp-1">{report.description}</h4>
                      <div className="flex items-center gap-4 mt-3">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">
                          Case ID: <span className="text-indigo-600">PS-{report.id.slice(-6)}</span>
                        </p>
                        <span className="w-1.5 h-1.5 bg-slate-200 rounded-full"></span>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">
                          {new Date(report.timestamp).toLocaleDateString('en-IN', {day:'numeric', month:'long', year:'numeric'})}
                        </p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setExpandedReport(expandedReport === report.id ? null : report.id)}
                      className={`px-12 py-5 rounded-2xl text-[12px] font-black uppercase tracking-widest transition-all shadow-2xl active:scale-95 ${expandedReport === report.id ? 'bg-slate-900 text-white shadow-slate-300' : 'bg-slate-100 text-slate-600 hover:bg-white hover:text-indigo-600 border border-slate-200'}`}
                    >
                      {expandedReport === report.id ? 'Minimize' : 'Track Activity'}
                    </button>
                  </div>

                  {expandedReport === report.id && (
                    <div className="px-8 pb-12 pt-6 border-t-4 border-slate-50 bg-slate-50/30 animate-in slide-in-from-top-6 duration-700">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div className="space-y-8">
                          <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100 relative overflow-hidden group">
                            <div className="absolute right-0 top-0 w-32 h-32 bg-indigo-50 rounded-bl-[5rem] -mr-10 -mt-10 group-hover:scale-110 transition-transform" />
                            <p className="relative z-10 text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-6">Original Narrative</p>
                            <p className="relative z-10 text-xl font-bold text-slate-800 leading-relaxed italic border-l-8 border-indigo-100 pl-8">"{report.description}"</p>
                            
                            <div className="mt-12 pt-10 border-t-2 border-slate-50">
                              <div className="flex items-center gap-4 mb-4">
                                <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-200">🤖</div>
                                <span className="text-[12px] font-black text-indigo-600 uppercase tracking-[0.2em]">AI Vision Telemetry</span>
                              </div>
                              <p className="text-sm text-slate-500 font-bold bg-slate-50 p-6 rounded-[2rem] border border-slate-100 italic leading-relaxed">
                                "{report.mediaTranscript || "Secure content analysis pending. High-resolution metadata suggests localized civic infrastructure degradation requiring urgent deployment."}"
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-8">
                          {report.adminReply ? (
                            <div className="bg-gradient-to-br from-indigo-700 to-indigo-900 text-white p-10 rounded-[3rem] shadow-[0_40px_80px_-20px_rgba(37,99,235,0.4)] relative overflow-hidden group">
                              <div className="absolute -right-16 -top-16 text-[12rem] opacity-5 group-hover:rotate-12 transition-transform duration-1000">🏛️</div>
                              <div className="relative z-10">
                                <div className="flex items-center gap-4 mb-8">
                                  <span className="w-3 h-8 bg-white rounded-full"></span>
                                  <span className="text-[12px] font-black uppercase tracking-[0.4em] text-white/70">Official Directive</span>
                                </div>
                                <p className="text-3xl font-black italic mb-10 leading-tight tracking-tight">"{report.adminReply}"</p>
                                <div className="flex items-center justify-between p-6 bg-white/10 rounded-3xl border border-white/10 backdrop-blur-xl">
                                   <div>
                                     <p className="text-[10px] font-black uppercase tracking-widest text-white/50 mb-1">Authenticated by</p>
                                     <p className="text-xs font-bold uppercase tracking-widest">Regional Command Node</p>
                                   </div>
                                   <span className="text-[10px] font-black text-white/40">{new Date(report.replyTimestamp || Date.now()).toLocaleString()}</span>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="p-16 border-4 border-dashed border-slate-200 rounded-[3rem] flex flex-col items-center justify-center text-center bg-white space-y-6 shadow-inner">
                               <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-4xl animate-spin-slow shadow-xl border-4 border-white">⚙️</div>
                               <div>
                                 <p className="text-[12px] font-black uppercase tracking-[0.5em] text-slate-400 mb-2">Queue Position #4</p>
                                 <p className="text-sm font-bold text-slate-500 italic">"The Regional Operations Center has acknowledged your case. Dispatch validation is in progress."</p>
                               </div>
                            </div>
                          )}

                          {report.status === 'COMPLETED' && !report.citizenFeedback && (
                            <div className="bg-emerald-50 p-10 rounded-[3rem] border-4 border-emerald-100 shadow-2xl animate-in zoom-in duration-700">
                               <div className="flex items-center gap-4 mb-8">
                                  <span className="text-3xl">🌟</span>
                                  <h5 className="text-[12px] font-black uppercase tracking-[0.4em] text-emerald-700">Post-Resolution Audit</h5>
                               </div>
                               <textarea 
                                 className="w-full p-8 rounded-[2rem] bg-white border-4 border-emerald-100 text-lg font-bold outline-none focus:ring-8 ring-emerald-200 focus:border-emerald-400 transition-all placeholder:text-emerald-200 shadow-inner"
                                 placeholder={t.feedbackPlaceholder}
                                 rows={3}
                                 value={feedbackInput[report.id] || ''}
                                 onChange={(e) => setFeedbackInput({...feedbackInput, [report.id]: e.target.value})}
                               />
                               <button 
                                 onClick={() => handleFeedbackSubmit(report.id)}
                                 className="w-full mt-8 py-6 bg-emerald-600 text-white rounded-[2.5rem] text-[12px] font-black uppercase tracking-[0.5em] hover:bg-emerald-700 transition-all shadow-2xl shadow-emerald-200 active:scale-95"
                               >
                                 Transmit Final Sentiment
                               </button>
                            </div>
                          )}
                          
                          {report.citizenFeedback && (
                            <div className="bg-emerald-50/80 p-8 rounded-[2.5rem] border-4 border-emerald-100 relative overflow-hidden">
                              <div className="absolute top-0 right-0 p-4 text-emerald-200 text-4xl opacity-20">✅</div>
                              <p className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.3em] mb-4 flex items-center gap-3">
                                <span className="w-3 h-3 bg-emerald-500 rounded-full animate-ping"></span> Feedback Logged
                              </p>
                              <p className="text-lg font-bold text-slate-700 italic border-l-4 border-emerald-200 pl-6">"{report.citizenFeedback}"</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
      
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 12s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default UserDashboard;
