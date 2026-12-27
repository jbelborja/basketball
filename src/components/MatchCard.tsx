import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { Game } from '../types/basketball';
import type { AppNavigationProp } from '../navigation/types';
import { formatDateES, isGameFinished } from '../utils/basketball';
import { isClubTeamSlug } from './AppShell';
import { TeamLogo } from './TeamLogo';
import { useBreakpoints } from '../hooks/useBreakpoints';

interface MatchCardProps {
  game: Game;
}

export function MatchCard({ game }: MatchCardProps) {
  const navigation = useNavigation<AppNavigationProp>();
  const { isSm } = useBreakpoints();
  const logoSize = isSm ? 56 : 40;
  const finished = isGameFinished(game);
  const homeWon =
    finished &&
    game.home_score != null &&
    game.away_score != null &&
    game.home_score > game.away_score;
  const awayWon =
    finished &&
    game.home_score != null &&
    game.away_score != null &&
    game.away_score > game.home_score;

  const homeClickable = isClubTeamSlug(game.home_slug);
  const awayClickable = isClubTeamSlug(game.away_slug);

  return (
    <Pressable
      onPress={() => navigation.navigate('GameDetail', { slug: game.slug })}
      className="bg-slate-900 border border-slate-800 rounded-3xl p-4 sm:p-6 gap-4"
    >
      {/* Top Metadata Header */}
      <View className="flex-row flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800/80">
        <View className="flex-row flex-wrap items-center gap-2 flex-1">
          <View className="px-2.5 py-1 rounded-full bg-slate-950 border border-slate-800">
            <Text className="text-[11px] font-bold text-purple-400">
              {game.category} {game.gender}
            </Text>
          </View>
          {game.league_title ? (
            <View className="px-2.5 py-1 rounded-full bg-slate-800/60 border border-slate-700/60 max-w-full sm:max-w-xs">
              <Text className="text-[11px] text-slate-400" numberOfLines={1}>
                🏆 {game.league_title}
              </Text>
            </View>
          ) : null}
          <Text className="text-xs text-slate-400 font-medium">
            📅 {formatDateES(game.date)}
            {game.time ? ` · 🕒 ${game.time}` : ''}
          </Text>
        </View>

        <View
          className={`px-2.5 py-1 rounded-full border ${
            finished
              ? 'bg-emerald-500/20 border-emerald-500/30'
              : 'bg-blue-500/20 border-blue-500/30'
          }`}
        >
          <Text
            className={`text-[10px] font-bold uppercase tracking-wider ${
              finished ? 'text-emerald-400' : 'text-blue-400'
            }`}
          >
            {finished ? 'FINALIZADO' : 'PRÓXIMO'}
          </Text>
        </View>
      </View>

      {/* Teams & Score Row */}
      <View className="flex-row items-center justify-between gap-2 sm:gap-4 py-1">
        {/* Home Team */}
        <Pressable
          disabled={!homeClickable}
          onPress={(e) => {
            e.stopPropagation();
            if (homeClickable) {
              navigation.navigate('TeamDetail', { slug: game.home_slug });
            }
          }}
          className="flex-1 min-w-0 items-center sm:flex-row sm:justify-end gap-1.5 sm:gap-3"
        >
          <View className="items-center sm:items-end sm:flex-1 min-w-0 order-2 sm:order-1">
            <Text
              className={`text-xs sm:text-lg font-bold text-center sm:text-right ${
                homeClickable ? 'text-white' : 'text-slate-200'
              }`}
              numberOfLines={2}
            >
              {game.home}
            </Text>
            <Text className="text-[10px] text-slate-500 uppercase font-semibold">
              Local
            </Text>
          </View>
          <TeamLogo
            logo={game.home_logo}
            size={logoSize}
            className="border-2 border-slate-800 order-1 sm:order-2 flex-shrink-0"
          />
        </Pressable>

        {/* Score / VS */}
        <View className="px-2.5 sm:px-3 py-1.5 sm:py-2 bg-slate-950 rounded-2xl border border-slate-800/80 items-center min-w-[70px] sm:min-w-[82px]">
          {finished && game.home_score != null && game.away_score != null ? (
            <View className="flex-row items-center gap-1">
              <Text
                className={`text-lg sm:text-3xl font-bold ${
                  homeWon ? 'text-purple-400' : 'text-white'
                }`}
              >
                {game.home_score}
              </Text>
              <Text className="text-slate-600 text-base sm:text-lg font-bold">-</Text>
              <Text
                className={`text-lg sm:text-3xl font-bold ${
                  awayWon ? 'text-purple-400' : 'text-white'
                }`}
              >
                {game.away_score}
              </Text>
            </View>
          ) : (
            <Text className="text-lg sm:text-2xl font-bold text-purple-400">VS</Text>
          )}
        </View>

        {/* Away Team */}
        <Pressable
          disabled={!awayClickable}
          onPress={(e) => {
            e.stopPropagation();
            if (awayClickable) {
              navigation.navigate('TeamDetail', { slug: game.away_slug });
            }
          }}
          className="flex-1 min-w-0 items-center sm:flex-row sm:justify-start gap-1.5 sm:gap-3"
        >
          <TeamLogo
            logo={game.away_logo}
            size={logoSize}
            className="border-2 border-slate-800 flex-shrink-0"
          />
          <View className="items-center sm:items-start sm:flex-1 min-w-0">
            <Text
              className={`text-xs sm:text-lg font-bold text-center sm:text-left ${
                awayClickable ? 'text-white' : 'text-slate-200'
              }`}
              numberOfLines={2}
            >
              {game.away}
            </Text>
            <Text className="text-[10px] text-slate-500 uppercase font-semibold">
              Visitante
            </Text>
          </View>
        </Pressable>
      </View>

      {/* Footer Venue + Detail CTA */}
      <View className="pt-3 border-t border-slate-800/80 flex-row items-center justify-between gap-2">
        <Pressable
          onPress={(e) => {
            e.stopPropagation();
            if (game.venue_slug) {
              navigation.navigate('VenueDetail', { slug: game.venue_slug });
            }
          }}
          className="flex-1"
        >
          <Text className="text-xs text-slate-400" numberOfLines={1}>
            📍 <Text className="text-slate-300 font-medium">{game.venue_title || game.venue}</Text>
          </Text>
        </Pressable>
        <Text className="text-xs font-bold text-purple-400">Ficha →</Text>
      </View>
    </Pressable>
  );
}
