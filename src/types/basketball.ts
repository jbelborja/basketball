export interface ClubInfo {
  url: string;
  id: string;
  slug: string;
  name: string;
  keyword: string;
  logo: string;
  rival_logo: string;
  coach: string;
  venue: string;
  venue_address: string;
  venue_slug: string;
  founded: number;
}

export interface Team {
  name: string;
  slug: string;
  category: string;
  gender: string;
  league_title: string;
  logo: string;
  coach: string;
  venue: string;
  established: number;
  wins: number;
  losses: number;
  league_position: number;
  description: string;
  weight: number;
}

export interface GameQuarters {
  home: number[];
  away: number[];
}

export interface Game {
  id: string;
  slug: string;
  date: string;
  time: string;
  status: string;
  home: string;
  home_slug: string;
  home_logo: string;
  home_score: number | null;
  away: string;
  away_slug: string;
  away_logo: string;
  away_score: number | null;
  quarters?: GameQuarters;
  venue: string;
  venue_slug: string;
  venue_title: string;
  venue_address: string;
  category: string;
  gender: string;
  league_title: string;
  mvp?: string;
  weight: number;
}

export interface StandingTeam {
  position: number;
  team: string;
  slug: string;
  league_title: string;
  logo: string;
  pj: number;
  v: number;
  d: number;
  pf: number;
  pc: number;
  dif: string;
  points: number;
  streak: string[];
  category: string;
  gender: string;
}

export interface ClassificationGroup {
  league_title: string;
  category: string;
  gender: string;
  team: string;
  max_pj: number;
  teams: StandingTeam[];
  weight: number;
}

export interface Venue {
  slug: string;
  title: string;
  address: string;
  raw_venue: string;
  maps_embed: string;
  maps_direct: string;
  matches_count: number;
}

export interface TeamRecord {
  wins: number;
  losses: number;
}
