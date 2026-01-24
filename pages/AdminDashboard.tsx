
import React, { useState } from 'react';
import { User, ProblemReport, DISTRICTS, CATEGORIES, ProblemStatus } from '../types';
import { translations } from '../i18n';

interface AdminDashboardProps {
  user: User;
  reports: ProblemReport[];
  onUpdateStatus: (id: string, status: ProblemStatus) => void;
  onLogout: () => void;
  onUpdateReply?: (id: string, reply: string) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user, reports, onUpdateStatus, onLogout, onUpdateReply }) => {
  const t = translations['en']; 
  const isMainAdmin = user.role === 'MAIN_ADMIN';
  
  const [filterDistrict, setFilterDistrict] = useState(user.district || 'All');
  const [replyInputs, setReplyInputs] = useState<Record<string, string>>({});
  
  const filteredReports = reports.filter(r => 
    (filterDistrict === 'All' ? true : r.district === filterDistrict)
  );

  const handleBroadcastReply = (id: string) => {
    const replyText = replyInputs[id]?.trim();
    if (!replyText) {
      alert("Please enter a message for the citizen.");
      return;
    }
    if (onUpdateReply) {
      onUpdateReply(id, replyText);
      setReplyInputs(prev => ({ ...prev, [id]: '' }));
      alert("Administrative response broadcasted successfully.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-200 pb-20 selection:bg-indigo-500/30">
      
      {/* Sleek Header */}
      <nav className="bg-slate-900/80 backdrop-blur-xl border-b border-white/5 py-4 px-8 sticky top-0 z-50 flex justify-between items-center shadow-xl">
        <div className="flex items-center gap-4">
           <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-2xl shadow-lg shadow-indigo-500/20">⚖️</div>
           <div>
             <h1 className="text-xl font-bold tracking-tight text-white leading-none">Command Center</h1>
             <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mt-1">Node: {user.role}</p>
           </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3 bg-white/5 p-1.5 rounded-xl border border-white/10">
            <span className="pl-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Sector:</span>
            {isMainAdmin ? (
              <select 
                className="bg-slate-800 text-white px-4 py-1.5 rounded-lg text-xs font-bold outline-none cursor-pointer border border-white/5"
                value={filterDistrict} onChange={(e) => setFilterDistrict(e.target.value)}
              >
                <option value="All">All Regions</option>
                {DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            ) : (
              <div className="bg-indigo-600/20 text-indigo-300 px-4 py-1.5 rounded-lg text-xs font-bold border border-indigo-500/30">
                {filterDistrict}
              </div>
            )}
          </div>
          <button onClick={onLogout} className="bg-rose-500/10 text-rose-500 border border-rose-500/20 px-4 py-2 rounded-xl text-xs font-bold hover:bg-rose-500 hover:text-white transition-all">
             Logout
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-6 lg:p-10">
        
        {/* KPI Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-slate-900/50 p-6 rounded-3xl border border-white/10 shadow-lg backdrop-blur-md">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Active Queue</p>
            <p className="text-5xl font-black text-white">{filteredReports.length}</p>
          </div>
          <div className="bg-rose-600/10 p-6 rounded-3xl border border-rose-500/20 shadow-lg backdrop-blur-md">
            <p className="text-xs font-bold text-rose-400 uppercase tracking-widest mb-2">Priority P1</p>
            <p className="text-5xl font-black text-rose-500 animate-pulse">{filteredReports.filter(r => r.isUrgent).length}</p>
          </div>
          <div className="sm:col-span-2 bg-indigo-600/10 p-6 rounded-3xl border border-indigo-500/20 shadow-lg backdrop-blur-md flex flex-col justify-center">
            <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-1">Authenticated Operator</p>
            <p className="text-2xl font-black text-white truncate">{user.username}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span className="text-[10px] font-bold text-emerald-500 uppercase">Secure Connection Active</span>
            </div>
          </div>
        </div>

        {/* Incident Feed */}
        <div className="space-y-6">
          <div className="flex items-center justify-between px-2">
             <h3 className="text-lg font-bold uppercase tracking-widest text-slate-400">Incident Matrix</h3>
             <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">{filterDistrict} Sector</span>
          </div>
          
          {filteredReports.length === 0 ? (
            <div className="py-20 bg-slate-900/30 rounded-3xl border border-dashed border-white/10 text-center">
               <span className="text-4xl mb-4 block">📡</span>
               <p className="text-slate-500 text-sm font-bold uppercase tracking-widest">Sector Static - No Active Alerts</p>
            </div>
          ) : (
            filteredReports.sort((a,b) => (b.isUrgent ? 1 : 0) - (a.isUrgent ? 1 : 0) || b.timestamp - a.timestamp).map(report => (
              <div key={report.id} className={`bg-slate-900/60 rounded-3xl border border-white/5 overflow-hidden transition-all hover:border-white/20 ${report.isUrgent ? 'ring-1 ring-rose-500/30 bg-rose-500/5' : ''}`}>
                 <div className="p-6 md:p-8 flex flex-col lg:flex-row gap-8">
                    
                    {/* Compact Control Node */}
                    <div className="flex flex-col items-center gap-4 lg:w-48 shrink-0">
                      <div className="text-5xl p-4 bg-slate-800/80 rounded-2xl border border-white/10 shadow-inner">
                        {CATEGORIES.find(c => c.id === report.category)?.icon}
                      </div>
                      <div className="grid grid-cols-1 gap-2 w-full">
                        {(['ACCEPTED', 'IN_PROCESS', 'COMPLETED'] as ProblemStatus[]).map(s => (
                          <button 
                            key={s} onClick={() => onUpdateStatus(report.id, s)}
                            className={`py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all border ${report.status === s ? 'bg-white text-slate-950 border-white shadow-lg' : 'bg-white/5 text-slate-500 border-transparent hover:bg-white/10 hover:text-white'}`}
                          >
                            {s.replace('_', ' ')}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Meta Data */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                        <div className="space-y-2">
                          <div className="flex items-center gap-3">
                            <h4 className="text-2xl font-bold text-white tracking-tight">{CATEGORIES.find(c => c.id === report.category)?.name}</h4>
                            {report.isUrgent && <span className="bg-rose-600 text-[10px] px-2 py-0.5 rounded-full text-white font-bold animate-pulse">P1</span>}
                          </div>
                          <div className="flex items-center gap-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                            <span className="bg-slate-800 px-2 py-1 rounded">#{report.id.slice(-6)}</span>
                            <span className="text-indigo-400">{report.district} » {report.city}</span>
                          </div>
                        </div>
                        <div className="text-right text-[10px] font-bold">
                           <p className="text-slate-500 uppercase mb-1">Citizen</p>
                           <p className="text-white text-sm">{report.username}</p>
                           <p className="text-slate-600 mt-1">{new Date(report.timestamp).toLocaleString()}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                         {/* Citizen Description */}
                         <div className="bg-slate-950/50 p-5 rounded-2xl border border-white/5">
                            <div className="flex items-center gap-2 mb-3">
                               <span className="w-1.5 h-4 bg-indigo-500 rounded-full"></span>
                               <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Statement</span>
                            </div>
                            <p className="text-sm font-medium text-slate-300 italic mb-4">"{report.description}"</p>
                            <div className="pt-4 border-t border-white/5">
                               <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-2">AI Diagnostic Summary</p>
                               <p className="text-xs text-slate-500 italic leading-relaxed">"{report.mediaTranscript || "No media telemetry detected."}"</p>
                            </div>
                         </div>

                         {/* Admin Actions */}
                         <div className="space-y-4">
                            <div className="bg-indigo-500/5 p-5 rounded-2xl border border-indigo-500/20 relative">
                               <label className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider mb-3 block">Portal Broadcast</label>
                               
                               {report.adminReply && (
                                 <div className="p-3 bg-indigo-950/50 rounded-xl border border-indigo-500/20 mb-3">
                                    <p className="text-[9px] font-bold text-indigo-400 uppercase mb-1">Live Reply:</p>
                                    <p className="text-xs font-medium text-indigo-200">"{report.adminReply}"</p>
                                 </div>
                               )}
                               
                               <textarea 
                                 className="w-full bg-slate-950/80 border border-white/10 rounded-xl px-4 py-3 text-sm font-medium outline-none focus:ring-2 ring-indigo-500/20 focus:border-indigo-500/40 resize-none text-white mb-3"
                                 placeholder="Type official response..."
                                 rows={3}
                                 value={replyInputs[report.id] || ''}
                                 onChange={(e) => setReplyInputs({...replyInputs, [report.id]: e.target.value})}
                               />
                               <button 
                                 onClick={() => handleBroadcastReply(report.id)}
                                 className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest shadow-lg shadow-indigo-900/20 transition-all flex items-center justify-center gap-2"
                               >
                                 <span>📡</span> {report.adminReply ? 'Update Broadcast' : 'Transmit Reply'}
                               </button>
                            </div>
                            
                            {report.citizenFeedback && (
                              <div className="bg-emerald-500/5 p-4 rounded-2xl border border-emerald-500/20">
                                 <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                                   <span>💎</span> Citizen Feedback
                                 </p>
                                 <p className="text-xs font-medium text-emerald-100 italic">"{report.citizenFeedback}"</p>
                              </div>
                            )}
                         </div>
                      </div>
                    </div>
                 </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
