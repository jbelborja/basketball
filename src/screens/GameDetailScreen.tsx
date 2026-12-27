import React from 'react';
import { Linking, Pressable, Text, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import { AppShell, isClubTeamSlug } from '../components/AppShell';
import { TeamLogo } from '../components/TeamLogo';
import { getGameBySlug } from '../data/basketballData';
import { useBreakpoints } from '../hooks/useBreakpoints';
import type { AppNavigationProp, RootStackParamList } from '../navigation/types';
import {
  buildGoogleCalendarUrl,
  formatDateES,
  isGameFinished,
} from '../utils/basketball';

export function GameDetailScreen() {
  const route = useRoute<RouteProp<RootStackParamList, 'GameDetail'>>();
  const navigation = useNavigation<AppNavigationProp>();
  const { isSm } = useBreakpoints();
  const logoSize = isSm ? 96 : 56;
  const game = getGameBySlug(route.params.slug);

  if (!game) {
    return (
      <AppShell showBack backLabel="Volver al Calendario">
        <View className="bg-slate-900 border border-slate-800 rounded-3xl p-10 items-center gap-2">
          <Text className="text-xl font-bold text-white">Partido no encontrado</Text>
          <Text className="text-sm text-slate-400">
            No se encontró el encuentro solicitado.
          </Text>
        </View>
      </AppShell>
    );
  }

  const finished = isGameFinished(game);
  const hasScore = game.home_score != null && game.away_score != null;
  const homeWon = finished && hasScore && game.home_score! > game.away_score!;
  const awayWon = finished && hasScore && game.away_score! > game.home_score!;
  const calendarUrl = buildGoogleCalendarUrl(game);

  const homeClickable = isClubTeamSlug(game.home_slug);
  const awayClickable = isClubTeamSlug(game.away_slug);

  return (
    <AppShell showBack backLabel="Volver al Calendario">
      <View className="gap-6 max-w-4xl w-full self-center">
        {/* SCOREBOARD HERO */}
        <View className="rounded-3xl bg-slate-950 border border-slate-800 overflow-hidden">
          {/* Metadata Bar */}
          <View className="px-5 py-4 border-b border-slate-800 flex-row flex-wrap items-center justify-between gap-2 bg-slate-900/60">
            <View className="flex-row flex-wrap items-center gap-2 flex-1">
              <Text className="text-xs font-bold uppercase tracking-wider text-purple-400">
                {game.category} {game.gender}
              </Text>
              {game.league_title ? (
                <View className="px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700">
                  <Text className="text-xs text-slate-300" numberOfLines={1}>
                    🏆 {game.league_title}
                  </Text>
                </View>
              ) : null}
              <Text className="text-xs text-slate-300 font-medium">
                📅 {formatDateES(game.date)} {game.time ? `· 🕒 ${game.time}` : ''}
              </Text>
            </View>

            <View className="flex-row items-center gap-2">
              {calendarUrl ? (
                <Pressable
                  onPress={() => Linking.openURL(calendarUrl)}
                  className="bg-slate-800 border border-slate-700 px-3 py-1.5 rounded-full"
                >
                  <Text className="text-xs font-bold text-slate-200 uppercase">
                    📅 Google Calendar
                  </Text>
                </Pressable>
              ) : null}

              <View
                className={`px-3 py-1.5 rounded-full border ${
                  finished
                    ? 'bg-emerald-500/20 border-emerald-500/30'
                    : 'bg-blue-500/20 border-blue-500/30'
                }`}
              >
                <Text
                  className={`text-xs font-bold ${
                    finished ? 'text-emerald-400' : 'text-blue-400'
                  }`}
                >
                  {finished ? 'FINALIZADO' : 'PRÓXIMO ENCUENTRO'}
                </Text>
              </View>
            </View>
          </View>

          {/* Teams & Big Score */}
          <View className="p-4 sm:p-10 flex-row items-center justify-between gap-2 sm:gap-4">
            <Pressable
              disabled={!homeClickable}
              onPress={() => navigation.navigate('TeamDetail', { slug: game.home_slug })}
              className="flex-1 min-w-0 items-center gap-2"
            >
              <TeamLogo
                logo={game.home_logo}
                size={logoSize}
                className="border-4 border-slate-800"
              />
              <Text className="text-sm sm:text-2xl text-white font-bold text-center" numberOfLines={2}>
                {game.home}
              </Text>
              <Text className="text-[10px] sm:text-xs text-slate-400 uppercase font-bold">
                Equipo Local
              </Text>
            </Pressable>

            <View className="items-center px-1 sm:px-3">
              {finished && hasScore ? (
                <View className="items-center gap-2">
                  <View className="flex-row items-center gap-1.5 sm:gap-2">
                    <Text
                      className={`text-2xl sm:text-5xl font-bold ${
                        homeWon ? 'text-purple-400' : 'text-white'
                      }`}
                    >
                      {game.home_score}
                    </Text>
                    <Text className="text-lg sm:text-2xl text-slate-600 font-bold">-</Text>
                    <Text
                      className={`text-2xl sm:text-5xl font-bold ${
                        awayWon ? 'text-purple-400' : 'text-white'
                      }`}
                    >
                      {game.away_score}
                    </Text>
                  </View>
                  <View className="bg-slate-900 px-2.5 sm:px-3 py-1 rounded-full border border-slate-800">
                    <Text className="text-[9px] sm:text-[10px] uppercase tracking-widest text-slate-400 font-bold">
                      Marcador Oficial
                    </Text>
                  </View>
                </View>
              ) : (
                <View className="items-center gap-1">
                  <Text className="text-2xl sm:text-5xl font-bold text-purple-400">
                    VS
                  </Text>
                  {game.time ? (
                    <Text className="text-[10px] sm:text-xs uppercase font-bold text-slate-400">
                      Hora: {game.time}
                    </Text>
                  ) : null}
                </View>
              )}
            </View>

            <Pressable
              disabled={!awayClickable}
              onPress={() => navigation.navigate('TeamDetail', { slug: game.away_slug })}
              className="flex-1 min-w-0 items-center gap-2"
            >
              <TeamLogo
                logo={game.away_logo}
                size={logoSize}
                className="border-4 border-slate-800"
              />
              <Text className="text-sm sm:text-2xl text-white font-bold text-center" numberOfLines={2}>
                {game.away}
              </Text>
              <Text className="text-[10px] sm:text-xs text-slate-400 uppercase font-bold">
                Equipo Visitante
              </Text>
            </Pressable>
          </View>

          {/* Venue Bar */}
          <Pressable
            onPress={() => {
              if (game.venue_slug) {
                navigation.navigate('VenueDetail', { slug: game.venue_slug });
              }
            }}
            className="bg-slate-900/80 px-6 py-3.5 border-t border-slate-800 flex-row items-center justify-between"
          >
            <Text className="text-xs text-slate-200 font-medium flex-1" numberOfLines={1}>
              📍 {game.venue_title || game.venue}
            </Text>
            <Text className="text-xs font-bold text-purple-400">Ver pabellón →</Text>
          </Pressable>
        </View>

        {/* QUARTERS BREAKDOWN */}
        {game.quarters &&
        game.quarters.home.length >= 4 &&
        game.quarters.away.length >= 4 ? (
          <View className="bg-slate-900 border border-slate-800 rounded-3xl p-6 gap-4">
            <View className="flex-row items-center justify-between border-b border-slate-800 pb-3">
              <Text className="text-xl text-white font-bold uppercase">
                Parciales por Cuarto
              </Text>
              <Text className="text-xs text-slate-400">4 periodos</Text>
            </View>

            <View className="gap-2">
              <View className="flex-row items-center py-2 border-b border-slate-800">
                <Text className="flex-1 text-xs font-bold text-slate-400 uppercase">
                  Equipo
                </Text>
                {['1Q', '2Q', '3Q', '4Q', 'FIN'].map((h) => (
                  <Text
                    key={h}
                    className="w-8 sm:w-10 text-center text-xs font-bold text-slate-400"
                  >
                    {h}
                  </Text>
                ))}
              </View>

              <View className="flex-row items-center py-2.5 border-b border-slate-800/60">
                <Text className="flex-1 text-xs sm:text-sm font-bold text-white pr-2" numberOfLines={1}>
                  {game.home}
                </Text>
                {game.quarters.home.slice(0, 4).map((pts, idx) => (
                  <Text key={idx} className="w-8 sm:w-10 text-center text-xs sm:text-sm text-slate-300">
                    {pts}
                  </Text>
                ))}
                <Text className="w-8 sm:w-10 text-center text-sm sm:text-base font-bold text-purple-400">
                  {game.home_score ?? '-'}
                </Text>
              </View>

              <View className="flex-row items-center py-2.5">
                <Text className="flex-1 text-xs sm:text-sm font-semibold text-slate-300 pr-2" numberOfLines={1}>
                  {game.away}
                </Text>
                {game.quarters.away.slice(0, 4).map((pts, idx) => (
                  <Text key={idx} className="w-8 sm:w-10 text-center text-xs sm:text-sm text-slate-400">
                    {pts}
                  </Text>
                ))}
                <Text className="w-8 sm:w-10 text-center text-sm sm:text-base font-bold text-slate-200">
                  {game.away_score ?? '-'}
                </Text>
              </View>
            </View>
          </View>
        ) : null}
      </View>
    </AppShell>
  );
}
