
export interface TournamentResult {
  eventId: string;
  eventName: string;
  modality: string; // e.g., "Combate", "Formas", "Armas"
  category: string; // e.g., "Adulto -75kg"
  position: number; // 1, 2, 3, 4, 5...
  pointsEarned: number;
}

export interface Athlete {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  team: string; // Equipo de competición
  school: string; // Escuela o Dojo base
  belt: string;
  points: number;
  rank: number; // Global Rank
  avatarUrl: string;
  
  // New Demographic Data
  gender: 'M' | 'F';
  birthDate: string; // ISO Date
  location: {
    state: string;
    municipality: string;
  };
  guardian?: { // For minors
    name: string;
    phone: string;
  };

  // Specific Category Rankings (For National View)
  categoryRankings: {
    category: string; // e.g., "Combate", "Formas", "Open Weight"
    rank: number;
  }[];

  // Specific History (For Event Results View)
  tournamentHistory: TournamentResult[];

  // New Physical Stats (Tale of the Tape)
  physical: {
    height: number; // cm
    weight: number; // kg
  };

  // New Combat Stats (From combat_stats table)
  stats: {
    wins: number;
    losses: number;
    draws: number;
    pointsScored: number; // Offensive
    pointsConceded: number; // Defensive
  };
}

export interface EventContactInfo {
  promoterName: string;
  phone: string;
  email: string;
  website?: string;
  address: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  location: string; // General location (City/Venue Name)
  discipline: string[];
  status: 'Open' | 'Closed' | 'Upcoming';
  imageUrl: string;
  isRegistered?: boolean;
  contactInfo?: EventContactInfo; // New field for detailed contact info
}

export interface Achievement {
  id: string;
  title: string; // Nombre del Torneo
  description?: string;
  category: string; // e.g. "Combate 75kg"
  position: number; // 1, 2, 3...
  date: string;
  points: number;
  iconType: 'medal' | 'trophy' | 'belt';
}

export interface ForumPost {
  id: string;
  author: string;
  avatarUrl: string;
  timeAgo: string;
  title: string;
  preview: string;
  likes: number;
  comments: number;
}

export interface OfficialCategory {
  code: string;
  modality: string;
  ageDivision: string;
  beltLevel: string;
  gender: string;
}
