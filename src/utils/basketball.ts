import type { ImageSourcePropType } from 'react-native';
import type { Game, Team, TeamRecord } from '../types/basketball';

const cbColmenarLogo = require('../../assets/images/teams/cbcolmenar.png');
const rivalLogo = require('../../assets/images/teams/rival.png');
export const gameBannerImage = require('../../assets/images/games/game-banner.jpg');

/**
 * Resolves a JSON logo path ("images/teams/cbcolmenar.png") to a bundled asset.
 */
export function resolveTeamLogo(logoPath?: string | null): ImageSourcePropType {
  if (logoPath && logoPath.includes('cbcolmenar')) {
    return cbColmenarLogo;
  }
  return rivalLogo;
}

export function makeCategoryGenderKey(category: string, gender: string): string {
  return `${category.toLowerCase()}|${gender.toLowerCase()}`;
}

export function getUniqueCategoryGenderOptions(
  teams: Team[]
): Array<{ key: string; label: string }> {
  const seen = new Set<string>();
  const options: Array<{ key: string; label: string }> = [];
  for (const t of teams) {
    const key = makeCategoryGenderKey(t.category, t.gender);
    if (!seen.has(key)) {
      seen.add(key);
      options.push({ key, label: `${t.category} ${t.gender}` });
    }
  }
  return options;
}

export function matchesCategoryGender(
  item: { category: string; gender: string },
  filterKey: string
): boolean {
  if (!filterKey || filterKey === 'all') return true;
  return makeCategoryGenderKey(item.category, item.gender) === filterKey;
}

export function isGameFinished(game: Game): boolean {
  return game.status.toLowerCase() === 'finalizado';
}

export function computeTeamRecord(slug: string, games: Game[]): TeamRecord {
  let wins = 0;
  let losses = 0;
  for (const g of games) {
    if (!isGameFinished(g)) continue;
    if (g.home_score == null || g.away_score == null) continue;
    if (g.home_slug === slug) {
      if (g.home_score > g.away_score) wins += 1;
      else if (g.home_score < g.away_score) losses += 1;
    } else if (g.away_slug === slug) {
      if (g.away_score > g.home_score) wins += 1;
      else if (g.away_score < g.home_score) losses += 1;
    }
  }
  return { wins, losses };
}

export function computeTeamStreak(
  teamSlug: string,
  leagueTitle: string,
  games: Game[],
  limit = 5
): Array<'V' | 'D'> {
  const sorted = games
    .filter((g) => isGameFinished(g) && g.league_title === leagueTitle)
    .slice()
    .sort((a, b) => b.weight - a.weight);

  const results: Array<'V' | 'D'> = [];
  for (const g of sorted) {
    if (g.home_score == null || g.away_score == null) continue;
    if (g.home_slug === teamSlug) {
      if (g.home_score > g.away_score) results.push('V');
      else if (g.home_score < g.away_score) results.push('D');
    } else if (g.away_slug === teamSlug) {
      if (g.away_score > g.home_score) results.push('V');
      else if (g.away_score < g.home_score) results.push('D');
    }
    if (results.length >= limit) break;
  }
  return results;
}

/**
 * Formats YYYY-MM-DD to DD/MM/YYYY.
 */
export function formatDateES(dateStr: string): string {
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export function buildGoogleCalendarUrl(game: Game): string | null {
  if (isGameFinished(game) || !game.time) return null;
  const dateCompact = game.date.replace(/-/g, '');
  const [hh, mm] = game.time.split(':').map((n) => parseInt(n, 10));
  if (Number.isNaN(hh) || Number.isNaN(mm)) return null;

  const pad = (n: number) => String(n).padStart(2, '0');
  const start = `${dateCompact}T${pad(hh)}${pad(mm)}00`;
  const endHour = (hh + 2) % 24;
  const end = `${dateCompact}T${pad(endHour)}${pad(mm)}00`;

  const title = `${game.home} vs ${game.away}`;
  const details = `Competición: ${game.league_title}\nCategoría: ${game.category} ${game.gender}`;
  const location = game.venue_address || game.venue;

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${start}/${end}`,
    details,
    location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
