
export type Language = 'en' | 'te';

export type UserRole = 'USER' | 'SUB_ADMIN' | 'MAIN_ADMIN';

export type ProblemStatus = 'ACCEPTED' | 'IN_PROCESS' | 'COMPLETED';

export interface User {
  username: string;
  role: UserRole;
  district?: string;
  city?: string;
  village?: string;
  address?: string;
  email?: string;
  language: Language;
}

export interface ProblemReport {
  id: string;
  userId: string;
  username: string;
  category: string;
  description: string;
  district: string;
  city: string;
  village: string;
  address: string;
  timestamp: number;
  status: ProblemStatus;
  isUrgent: boolean;
  adminReply?: string;
  replyTimestamp?: number;
  citizenFeedback?: string;
  mediaTranscript?: string;
  media?: {
    type: 'image' | 'video' | 'voice' | 'text';
    data?: string; // base64
    mimeType?: string;
  };
}

export const DISTRICTS = [
  "Visakhapatnam", "Krishna", "Guntur", "SPSR Nellore", "Chittoor", "Kurnool", "YSR Kadapa", "Anantapur", "Prakasam"
];

export const LOCATIONS_MOCK: Record<string, Record<string, string[]>> = {
  "Visakhapatnam": {
    "Visakhapatnam": ["Sabbavaram", "Pendurthi", "Bheemunipatnam"],
    "Gajuwaka": ["Atchutapuram"],
    "Anakapalle": ["Sabbavaram", "Atchutapuram"]
  },
  "Krishna": {
    "Vijayawada": ["Kankipadu", "Penamaluru"],
    "Machilipatnam": ["Gannavaram"],
    "Gudivada": ["Vuyyuru"]
  },
  "Guntur": {
    "Guntur": ["Tadikonda", "Pedakakani"],
    "Tenali": ["Chebrolu"],
    "Mangalagiri": ["Prathipadu"],
    "Vinukonda": ["T. Cherlopalli"]
  },
  "SPSR Nellore": {
    "Nellore": ["Kovur", "Buchireddypalem"],
    "Kavali": ["Allur"],
    "Gudur": ["Rapur"]
  },
  "Chittoor": {
    "Tirupati": ["Chandragiri", "Pakala"],
    "Chittoor": ["Yerpedu"],
    "Srikalahasti": ["Puthalapattu"]
  },
  "Kurnool": {
    "Kurnool": ["Orvakal", "Pattikonda"],
    "Nandyal": ["Banaganapalle"],
    "Adoni": ["Bethamcherla"]
  },
  "YSR Kadapa": {
    "Kadapa": ["Badvel", "Mydukur"],
    "Proddatur": ["Jammalamadugu"],
    "Pulivendula": ["Vempalle"]
  },
  "Anantapur": {
    "Anantapur": ["Bukkarayasamudram", "Gooty"],
    "Tadipatri": ["Kalyandurg"],
    "Dharmavaram": ["Singanamala"]
  },
  "Prakasam": {
    "Ongole": ["Santhanuthalapadu"],
    "Markapur": ["Donakonda"]
  }
};

export const CATEGORIES = [
  { 
    id: 'water', 
    name: 'Water Problems', 
    nameTe: 'నీటి సమస్యలు', 
    icon: '💧', 
    image: 'https://images.unsplash.com/photo-1541830105151-24959146522c?q=80&w=2500&auto=format&fit=crop',
    desc: 'Leaking pipelines, scarcity, and residents collecting water in buckets.' 
  },
  { 
    id: 'road', 
    name: 'Road Problems', 
    nameTe: 'రోడ్డు సమస్యలు', 
    icon: '🛣️', 
    image: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?q=80&w=2500&auto=format&fit=crop',
    desc: 'Damaged roads with deep potholes after rainfall and public inconvenience.' 
  },
  { 
    id: 'dust', 
    name: 'Dust & Waste', 
    nameTe: 'దుమ్ము & చెత్త సమస్యలు', 
    icon: '💨', 
    image: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?q=80&w=2400&auto=format&fit=crop',
    desc: 'Garbage overflowing on roadsides with stray animals and sanitation concerns.' 
  },
  { 
    id: 'drainage', 
    name: 'Drainage Problems', 
    nameTe: 'డ్రైనేజీ సమస్యలు', 
    icon: '🚽', 
    image: 'https://images.unsplash.com/photo-1542080681-b52d382452af?q=80&w=2500&auto=format&fit=crop',
    desc: 'Overflowing open drainage systems with dirty water on residential streets.' 
  },
  { 
    id: 'electricity', 
    name: 'Electricity Problems', 
    nameTe: 'విద్యుత్ సమస్యలు', 
    icon: '⚡', 
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=2500&auto=format&fit=crop',
    desc: 'Non-working streetlights and sparking wires causing safety concerns at night.' 
  },
  { 
    id: 'other', 
    name: 'All Problems', 
    nameTe: 'అన్ని సమస్యలు', 
    icon: '🏛️', 
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=2500&auto=format&fit=crop',
    desc: 'Comprehensive reporting for all other civic infrastructure and public issues.' 
  }
];
