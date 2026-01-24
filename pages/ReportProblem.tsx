
import React, { useState, useRef } from 'react';
import { useNavigate, useParams, Navigate } from 'react-router-dom';
import { User, ProblemReport, CATEGORIES, ProblemStatus } from '../types';
import { translations } from '../i18n';
import { checkDuplicateProblem, transcribeMedia } from '../services/geminiService';

interface ReportProblemProps {
  user: User;
  existingReports: ProblemReport[];
  onAddReport: (report: ProblemReport) => void;
  onLogout: () => void;
}

const ReportProblem: React.FC<ReportProblemProps> = ({ user, existingReports, onAddReport, onLogout }) => {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const t = translations[user.language];
  const category = CATEGORIES.find(c => c.id === categoryId);

  const [description, setDescription] = useState('');
  const [isUrgent, setIsUrgent] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [media, setMedia] = useState<{ type: 'image' | 'video' | 'voice' | 'text', data?: string, mimeType?: string } | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [aiTranscript, setAiTranscript] = useState<string | undefined>();
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const handleMediaProcess = async (data: string, type: string, mime: string) => {
    setIsProcessing(true);
    setMedia({ type: type as any, data, mimeType: mime });
    const summary = await transcribeMedia(data, mime, category?.name || 'General');
    setAiTranscript(summary);
    setIsProcessing(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'image' | 'video') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleMediaProcess(reader.result as string, type, file.type);
      };
      reader.readAsDataURL(file);
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      audioChunksRef.current = [];
      recorder.ondataavailable = (e) => audioChunksRef.current.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.onloadend = () => handleMediaProcess(reader.result as string, 'voice', 'audio/webm');
        reader.readAsDataURL(blob);
      };
      recorder.start();
      setIsRecording(true);
    } catch (err) { console.error(err); }
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;
    setIsProcessing(true);
    setError(null);

    try {
      const isDuplicate = await checkDuplicateProblem(
        { description, category: categoryId!, district: user.district!, city: user.city! },
        existingReports
      );

      if (isDuplicate) {
        setError(t.duplicateError);
        setIsProcessing(false);
        return;
      }

      const newReport: ProblemReport = {
        id: Date.now().toString(),
        userId: user.username,
        username: user.username,
        category: categoryId!,
        description,
        district: user.district!,
        city: user.city!,
        village: user.village!,
        address: user.address!,
        timestamp: Date.now(),
        status: 'ACCEPTED',
        isUrgent,
        media: media || { type: 'text' },
        mediaTranscript: aiTranscript
      };

      onAddReport(newReport);
      navigate('/dashboard');
    } catch (err) {
      setError("Submission failed. Try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (!category) return <Navigate to="/dashboard" />;

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20">
      {/* Dynamic Nav Header */}
      <nav className={`p-6 text-white shadow-2xl transition-all duration-700 sticky top-0 z-50 ${isUrgent ? 'bg-rose-600' : 'bg-slate-900'}`}>
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <button onClick={() => navigate('/dashboard')} className="font-black text-xs uppercase tracking-[0.2em] flex items-center gap-2 hover:opacity-70 transition-opacity">
            <span className="text-xl">←</span> {t.dashboard}
          </button>
          <div className="text-center">
            <h1 className="text-2xl font-black uppercase tracking-tighter">
              {user.language === 'te' ? category.nameTe : category.name}
            </h1>
            <p className="text-[9px] font-black uppercase tracking-[0.3em] opacity-60 mt-1">Incident Report Portal</p>
          </div>
          <button onClick={onLogout} className="text-xs font-black uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity">Logout</button>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto p-4 md:p-8">
        
        {/* Category Hero Section with High-Clarity Image */}
        <div className="relative h-[250px] md:h-[350px] rounded-[3.5rem] overflow-hidden shadow-2xl mb-12 border-4 border-white">
           <div 
             className="absolute inset-0 bg-cover bg-center" 
             style={{ backgroundImage: `url(${category.image})` }} 
           />
           <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />
           <div className="absolute inset-0 p-10 flex flex-col justify-end">
              <span className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-xl border border-white/30 flex items-center justify-center text-3xl mb-4 shadow-xl">
                 {category.icon}
              </span>
              <h2 className="text-white text-4xl md:text-5xl font-black uppercase tracking-tighter drop-shadow-2xl">
                Reporting {category.name}
              </h2>
              <p className="text-white/80 font-bold tracking-tight text-lg mt-2 max-w-xl">
                {category.desc}
              </p>
           </div>
        </div>

        <div className="bg-white rounded-[3.5rem] shadow-xl border border-slate-100 p-8 md:p-16 relative overflow-hidden">
          {/* Subtle Accent Background */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 rounded-bl-[10rem] -mr-20 -mt-20 -z-10" />

          <form onSubmit={handleSubmit} className="space-y-12">
            
            {/* Priority Toggle */}
            <div className={`flex flex-col md:flex-row items-center justify-between p-8 rounded-[2.5rem] border-4 transition-all duration-500 ${isUrgent ? 'bg-rose-50 border-rose-100 ring-4 ring-rose-50' : 'bg-slate-50 border-slate-50'}`}>
               <div className="flex items-center gap-6 mb-6 md:mb-0">
                  <div className={`w-16 h-16 rounded-3xl flex items-center justify-center text-4xl transition-all shadow-xl ${isUrgent ? 'bg-rose-500 text-white animate-pulse' : 'bg-white text-slate-300'}`}>
                    {isUrgent ? '🚨' : '⚡'}
                  </div>
                  <div>
                    <h4 className="text-lg font-black uppercase tracking-widest text-slate-800">{t.urgent}</h4>
                    <p className="text-xs font-bold text-slate-400 max-w-[300px] mt-1">{t.urgentWarning}</p>
                  </div>
               </div>
               <label className="relative inline-flex items-center cursor-pointer scale-125">
                <input type="checkbox" className="sr-only peer" checked={isUrgent} onChange={() => setIsUrgent(!isUrgent)} />
                <div className="w-16 h-8 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-1 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-rose-500 shadow-inner"></div>
              </label>
            </div>

            {/* Description Area */}
            <div className="group">
              <label className="block text-sm font-black text-slate-400 uppercase tracking-[0.3em] mb-4 px-6 group-focus-within:text-indigo-600 transition-colors">
                {t.description}
              </label>
              <textarea 
                required rows={5}
                placeholder={user.language === 'te' ? "సమస్యను వివరంగా వివరించండి..." : "Provide a clear, high-detail description of the issue..."}
                className="w-full px-8 py-8 bg-slate-50 border-4 border-transparent focus:border-indigo-500 focus:bg-white rounded-[2.5rem] outline-none transition-all font-bold text-xl text-slate-900 shadow-inner placeholder:text-slate-300"
                value={description} onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            {/* Media Attachment Grid */}
            <div className="space-y-6">
              <label className="block text-sm font-black text-slate-400 uppercase tracking-[0.3em] mb-4 px-6">{t.attachMedia}</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <label className="group flex flex-col items-center justify-center aspect-square border-4 border-dashed border-slate-100 rounded-[2.5rem] hover:border-indigo-500 hover:bg-indigo-50 cursor-pointer transition-all shadow-sm">
                  <span className="text-4xl mb-2 group-hover:scale-110 transition-transform">📸</span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Photo</span>
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileChange(e, 'image')} />
                </label>
                <label className="group flex flex-col items-center justify-center aspect-square border-4 border-dashed border-slate-100 rounded-[2.5rem] hover:border-indigo-500 hover:bg-indigo-50 cursor-pointer transition-all shadow-sm">
                  <span className="text-4xl mb-2 group-hover:scale-110 transition-transform">📽️</span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Video</span>
                  <input type="file" accept="video/*" className="hidden" onChange={(e) => handleFileChange(e, 'video')} />
                </label>
                <button 
                  type="button" onClick={isRecording ? stopRecording : startRecording}
                  className={`group flex flex-col items-center justify-center aspect-square border-4 border-dashed rounded-[2.5rem] transition-all shadow-sm ${isRecording ? 'border-rose-500 bg-rose-50 text-rose-600' : 'border-slate-100 hover:border-indigo-500 hover:bg-indigo-50'}`}
                >
                  <span className={`text-4xl mb-2 transition-transform ${isRecording ? 'animate-pulse' : 'group-hover:scale-110'}`}>
                    {isRecording ? '⏹️' : '🎙️'}
                  </span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Audio</span>
                </button>
                {media ? (
                  <div className="bg-indigo-600 rounded-[2.5rem] flex flex-col items-center justify-center text-white p-4 relative shadow-2xl animate-in zoom-in duration-300">
                    <span className="text-5xl mb-2">{media.type === 'image' ? '🖼️' : media.type === 'video' ? '📺' : '🎵'}</span>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em]">Evidence Logged</span>
                    <button onClick={() => {setMedia(null); setAiTranscript(undefined);}} className="absolute top-4 right-4 bg-white/20 hover:bg-white text-indigo-600 rounded-full w-8 h-8 flex items-center justify-center font-black transition-colors shadow-lg">×</button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center aspect-square bg-slate-50/50 rounded-[2.5rem] border-4 border-slate-50">
                    <span className="text-4xl opacity-10">📄</span>
                  </div>
                )}
              </div>

              {/* AI Insight Card */}
              {aiTranscript && (
                <div className="p-8 bg-gradient-to-br from-emerald-50 to-teal-50 border-4 border-emerald-100 rounded-[3rem] shadow-xl animate-in slide-in-from-bottom-6 duration-700 relative overflow-hidden group">
                  <div className="absolute right-0 top-0 text-7xl opacity-5 group-hover:rotate-12 transition-transform duration-1000">🤖</div>
                  <div className="flex items-center gap-4 mb-4 relative z-10">
                    <div className="w-10 h-10 rounded-2xl bg-emerald-600 flex items-center justify-center text-white shadow-lg">🧠</div>
                    <span className="text-[11px] font-black uppercase tracking-[0.4em] text-emerald-700">{t.aiTranscript}</span>
                  </div>
                  <p className="text-lg font-bold text-emerald-900 italic leading-relaxed relative z-10">"{aiTranscript}"</p>
                </div>
              )}
            </div>

            {/* Submission Logic Feedback */}
            {isProcessing && (
              <div className="flex items-center justify-center gap-5 bg-indigo-50 p-10 rounded-[2.5rem] border-4 border-indigo-100 animate-pulse">
                <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                <div className="text-left">
                  <span className="block text-sm font-black uppercase tracking-[0.5em] text-indigo-600">{t.processingAI}</span>
                  <p className="text-[10px] font-bold text-indigo-400 uppercase mt-1">Cross-referencing database & analyzing media...</p>
                </div>
              </div>
            )}

            {error && (
              <div className="p-8 bg-rose-50 border-4 border-rose-100 rounded-[2.5rem] text-rose-600 text-sm font-black shadow-lg animate-in shake-in duration-500">
                <div className="flex items-center gap-4">
                  <span className="text-2xl">⚠️</span>
                  <p className="uppercase tracking-widest">{error}</p>
                </div>
              </div>
            )}

            <button 
              type="submit" disabled={isProcessing}
              className={`w-full py-8 rounded-[3rem] text-white font-black text-xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] transition-all duration-500 active:scale-95 uppercase tracking-[0.6em] relative overflow-hidden group ${isProcessing ? 'bg-slate-300' : isUrgent ? 'bg-rose-600' : 'bg-indigo-600'}`}
            >
              <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              <span className="relative z-10">{t.submit}</span>
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default ReportProblem;
