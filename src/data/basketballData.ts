import clubJson from '../../data/club.json';
import teamsJson from '../../data/teams.json';
import gamesJson from '../../data/games.json';
import classificationJson from '../../data/classification.json';
import venuesJson from '../../data/venues.json';
import type {
  ClubInfo,
  Team,
  Game,
  ClassificationGroup,
  Venue,
} from '../types/basketball';

export const clubData = clubJson as ClubInfo;
export const teamsData = (teamsJson as Team[]).slice().sort((a, b) => a.weight - b.weight);
export const gamesData = gamesJson as Game[];
export const classificationData = (classificationJson as ClassificationGroup[])
  .slice()
  .sort((a, b) => (a.weight ?? 0) - (b.weight ?? 0));
export const venuesData = venuesJson as Venue[];

export const teamSlugsSet = new Set(teamsData.map((t) => t.slug));

export function getTeamBySlug(slug?: string): Team | undefined {
  if (!slug) return undefined;
  return teamsData.find((t) => t.slug === slug);
}

export function getGameBySlug(slug: string): Game | undefined {
  return gamesData.find((g) => g.slug === slug);
}

export function getVenueBySlug(slug: string): Venue | undefined {
  return venuesData.find((v) => v.slug === slug);
}
