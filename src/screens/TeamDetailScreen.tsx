import React, { useMemo } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import { AppShell } from '../components/AppShell';
import { MatchCard } from '../components/MatchCard';
import { TeamLogo } from '../components/TeamLogo';
import { clubData, gamesData, getTeamBySlug } from '../data/basketballData';
import { useBreakpoints } from '../hooks/useBreakpoints';
import type { AppNavigationProp, RootStackParamList } from '../navigation/types';
import {
  computeTeamRecord,
  computeTeamStreak,
  formatDateES,
  isGameFinished,
} from '../utils/basketball';

export function TeamDetailScreen() {
  const route = useRoute<RouteProp<RootStackParamList, 'TeamDetail'>>();
  const navigation = useNavigation<AppNavigationProp>();
  const { isSm } = useBreakpoints();
  const team = getTeamBySlug(route.params.slug);

  const teamGames = useMemo(() => {
    if (!team) return [];
    return gamesData
      .filter((g) => g.home_slug === team.slug || g.away_slug === team.slug)
      .slice()
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [team]);

  const nextMatch = useMemo(
    () => teamGames.find((g) => !isGameFinished(g)),
    [teamGames]
  );

  if (!team) {
    return (
      <AppShell showBack backLabel="Volver a Equipos">
        <View className="bg-slate-900 border border-slate-800 rounded-3xl p-10 items-center">
          <Text className="text-xl font-bold text-white">Equipo no encontrado</Text>
        </View>
      </AppShell>
    );
  }

  const record = computeTeamRecord(team.slug, gamesData);
  const streak = computeTeamStreak(team.slug, team.league_title, gamesData);

  return (
    <AppShell showBack backLabel="Volver a Equipos">
      <View className="gap-8">
        {/* HERO BANNER */}
        <View className="rounded-3xl bg-slate-950 border border-slate-800 p-6 sm:p-10">
          <View className="flex-col md:flex-row items-center md:items-start gap-6">
            <View className="relative items-center">
              <TeamLogo
                logo={team.logo}
                size={isSm ? 144 : 112}
                className="border-4 border-purple-500/80"
              />
              <View className="mt-2 bg-purple-600 px-3 py-1 rounded-full">
                <Text className="text-white text-xs font-bold">
                  #{team.league_position || 1} LIGA
                </Text>
              </View>
            </View>

            <View className="flex-1 gap-4 items-center md:items-start">
              <View className="flex-row flex-wrap justify-center md:justify-start gap-2">
                <View className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20">
                  <Text className="text-xs font-bold uppercase text-purple-400">
                    {team.category} {team.gender}
                  </Text>
                </View>
                <View className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700">
                  <Text className="text-xs font-semibold text-slate-300">
                    Fundado en {team.established || clubData.founded}
                  </Text>
                </View>
                {team.league_title ? (
                  <View className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700">
                    <Text className="text-xs font-semibold text-slate-300">
                      {team.league_title}
                    </Text>
                  </View>
                ) : null}
              </View>

              <Text className="text-2xl sm:text-5xl text-white font-bold uppercase text-center md:text-left">
                {team.name}
              </Text>

              <View className="flex-col sm:flex-row gap-3 w-full">
                <View className="flex-1 bg-slate-900 border border-slate-800 p-3 rounded-2xl">
                  <Text className="text-[10px] uppercase font-bold text-slate-500">
                    Entrenador
                  </Text>
                  <Text className="text-sm font-bold text-slate-200 mt-0.5">
                    {team.coach || clubData.coach}
                  </Text>
                </View>
                <View className="flex-1 bg-slate-900 border border-slate-800 p-3 rounded-2xl">
                  <Text className="text-[10px] uppercase font-bold text-slate-500">
                    Pabellón Local
                  </Text>
                  <Text className="text-sm font-bold text-slate-200 mt-0.5">
                    {team.venue || clubData.venue}
                  </Text>
                </View>
                <View className="flex-1 bg-slate-900 border border-slate-800 p-3 rounded-2xl">
                  <Text className="text-[10px] uppercase font-bold text-slate-500">
                    Balance
                  </Text>
                  <Text className="text-base font-bold text-emerald-400 mt-0.5">
                    {record.wins}V - {record.losses}D
                  </Text>
                  <View className="flex-row items-center gap-1 mt-1.5">
                    {streak.length > 0 ? (
                      streak.map((res, idx) => (
                        <View
                          key={idx}
                          className={`w-5 h-5 rounded-md items-center justify-center border ${
                            res === 'V'
                              ? 'bg-emerald-500/20 border-emerald-500/30'
                              : 'bg-red-500/20 border-red-500/30'
                          }`}
                        >
                          <Text
                            className={`text-[10px] font-bold ${
                              res === 'V' ? 'text-emerald-400' : 'text-red-400'
                            }`}
                          >
                            {res}
                          </Text>
                        </View>
                      ))
                    ) : (
                      <Text className="text-[11px] text-slate-400">
                        Sin partidos finalizados
                      </Text>
                    )}
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* IDENTITY + NEXT MATCH */}
        <View className="flex-col lg:flex-row gap-6">
          <View className="lg:w-1/3 bg-slate-900 border border-slate-800 rounded-3xl p-6 gap-4">
            <Text className="text-xl text-white font-bold uppercase">
              Identidad de Juego
            </Text>
            <Text className="text-slate-300 text-sm leading-relaxed">
              {team.description}
            </Text>

            <View className="pt-4 border-t border-slate-800 gap-3">
              <Text className="text-xs font-bold uppercase tracking-wider text-purple-400">
                Próximo Compromiso
              </Text>
              {nextMatch ? (
                <Pressable
                  onPress={() =>
                    navigation.navigate('GameDetail', { slug: nextMatch.slug })
                  }
                  className="bg-slate-950 p-4 rounded-2xl border border-slate-800 gap-1.5"
                >
                  <Text className="text-xs text-slate-400">
                    📅 {formatDateES(nextMatch.date)}
                    {nextMatch.time ? ` · 🕒 ${nextMatch.time}` : ''}
                  </Text>
                  <Text className="font-bold text-white text-sm">
                    {nextMatch.home} vs {nextMatch.away}
                  </Text>
                  <Text className="text-xs text-slate-500">
                    📍 {nextMatch.venue_title || nextMatch.venue}
                  </Text>
                  <Text className="text-xs font-bold text-purple-400 mt-1">
                    Ver detalles →
                  </Text>
                </Pressable>
              ) : (
                <View className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                  <Text className="text-xs text-slate-400">
                    Sin próximos partidos programados.
                  </Text>
                </View>
              )}
            </View>
          </View>

          {/* TEAM CALENDAR */}
          <View className="flex-1 bg-slate-900 border border-slate-800 rounded-3xl p-6 gap-4">
            <View className="border-b border-slate-800 pb-4">
              <Text className="text-xs font-bold uppercase tracking-wider text-purple-400">
                Temporada 2026/27
              </Text>
              <Text className="text-2xl text-white font-bold uppercase">
                Calendario de Partidos ({teamGames.length})
              </Text>
            </View>

            {teamGames.length === 0 ? (
              <Text className="text-sm text-slate-400">
                No hay partidos registrados para este equipo.
              </Text>
            ) : (
              <View className="gap-4">
                {teamGames.map((game) => (
                  <MatchCard key={game.id} game={game} />
                ))}
              </View>
            )}
          </View>
        </View>
      </View>
    </AppShell>
  );
}
