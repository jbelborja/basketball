import React, { useMemo, useState } from 'react';
import { Modal, Pressable, ScrollView, Text, View } from 'react-native';
import { useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import { AppShell } from '../components/AppShell';
import { MatchCard } from '../components/MatchCard';
import { useFilter } from '../context/FilterContext';
import { clubData, gamesData } from '../data/basketballData';
import type { RootStackParamList } from '../navigation/types';
import { isGameFinished, matchesCategoryGender } from '../utils/basketball';

type StatusFilter = 'all' | 'finalizado' | 'proximo';

export function GamesScreen() {
  const route = useRoute<RouteProp<RootStackParamList, 'Games'>>();
  const initialParams = route.params;

  const { selectedCategoryGender } = useFilter();
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [selectedLeague, setSelectedLeague] = useState<string>(
    initialParams?.leagueTitle ?? 'all'
  );
  const [teamSlugFilter, setTeamSlugFilter] = useState<string | undefined>(
    initialParams?.teamSlug
  );
  const [leagueModalOpen, setLeagueModalOpen] = useState(false);

  const availableLeagues = useMemo(() => {
    const set = new Set<string>();
    for (const g of gamesData) {
      if (g.league_title && matchesCategoryGender(g, selectedCategoryGender)) {
        set.add(g.league_title);
      }
    }
    return Array.from(set).sort();
  }, [selectedCategoryGender]);

  const filteredGames = useMemo(() => {
    return gamesData
      .filter((g) => {
        if (!matchesCategoryGender(g, selectedCategoryGender)) return false;
        if (selectedLeague !== 'all' && g.league_title !== selectedLeague) return false;
        if (
          teamSlugFilter &&
          g.home_slug !== teamSlugFilter &&
          g.away_slug !== teamSlugFilter
        ) {
          return false;
        }
        if (statusFilter === 'finalizado' && !isGameFinished(g)) return false;
        if (statusFilter === 'proximo' && isGameFinished(g)) return false;
        return true;
      })
      .slice()
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [selectedCategoryGender, selectedLeague, teamSlugFilter, statusFilter]);

  return (
    <AppShell activeRoute="Games">
      <View className="gap-6">
        {/* HEADER */}
        <View className="border-b border-slate-800 pb-6 gap-4">
          <View>
            <Text className="text-xs font-bold uppercase tracking-wider text-purple-400">
              Temporada Oficial
            </Text>
            <Text className="text-3xl sm:text-4xl text-white font-bold uppercase tracking-tight">
              Calendario & Resultados
            </Text>
            <Text className="text-slate-400 text-sm mt-1">
              Encuentros ordenados por fecha del {clubData.name} y sus grupos federados.
            </Text>
          </View>

          {/* FILTERS */}
          <View className="flex-row flex-wrap items-center justify-between gap-3">
            {/* Status Pills */}
            <View className="flex-row rounded-2xl bg-slate-950 border border-slate-800 p-1">
              {(
                [
                  { id: 'all', label: 'Todos' },
                  { id: 'finalizado', label: 'Finalizados' },
                  { id: 'proximo', label: 'Próximos' },
                ] as const
              ).map((pill) => {
                const active = statusFilter === pill.id;
                return (
                  <Pressable
                    key={pill.id}
                    onPress={() => setStatusFilter(pill.id)}
                    className={`px-3 sm:px-4 py-2 rounded-xl ${
                      active ? 'bg-purple-600' : 'bg-transparent'
                    }`}
                  >
                    <Text
                      className={`text-xs font-bold ${
                        active ? 'text-white' : 'text-slate-400'
                      }`}
                    >
                      {pill.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {/* League Selector */}
            <Pressable
              onPress={() => setLeagueModalOpen(true)}
              className="bg-slate-950 border border-slate-700/70 rounded-xl px-4 py-2.5 w-full sm:w-auto sm:max-w-xs"
            >
              <Text className="text-xs font-semibold text-slate-200" numberOfLines={1}>
                🏆 {selectedLeague === 'all' ? 'Todas las Ligas' : selectedLeague} ▼
              </Text>
            </Pressable>
          </View>

          {teamSlugFilter ? (
            <View className="flex-row items-center justify-between bg-purple-500/10 border border-purple-500/30 rounded-xl px-4 py-2.5">
              <Text className="text-xs text-purple-300 font-semibold">
                Filtrando por equipo: {initialParams?.teamName ?? teamSlugFilter}
              </Text>
              <Pressable onPress={() => setTeamSlugFilter(undefined)}>
                <Text className="text-xs font-bold text-purple-400">Quitar filtro ✕</Text>
              </Pressable>
            </View>
          ) : null}
        </View>

        {/* MATCHES COUNT */}
        <Text className="text-xs text-slate-400 font-medium">
          Mostrando {filteredGames.length} partido(s)
        </Text>

        {/* MATCHES LIST */}
        {filteredGames.length === 0 ? (
          <View className="bg-slate-900 border border-slate-800 rounded-3xl p-10 items-center gap-2">
            <Text className="text-3xl">🏀</Text>
            <Text className="text-lg font-bold text-white">Sin partidos en este filtro</Text>
            <Text className="text-sm text-slate-400 text-center">
              Prueba cambiando el estado, la liga o el filtro de categoría.
            </Text>
          </View>
        ) : (
          <View className="gap-4">
            {filteredGames.map((game) => (
              <MatchCard key={game.id} game={game} />
            ))}
          </View>
        )}
      </View>

      {/* LEAGUE PICKER MODAL */}
      <Modal
        visible={leagueModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setLeagueModalOpen(false)}
      >
        <Pressable
          onPress={() => setLeagueModalOpen(false)}
          className="flex-1 bg-black/70 justify-center items-center p-4"
        >
          <Pressable
            onPress={() => {}}
            className="w-full max-w-lg bg-slate-900 border border-slate-700 rounded-3xl p-5 max-h-[80%]"
          >
            <View className="flex-row items-center justify-between pb-3 border-b border-slate-800 mb-3">
              <Text className="text-base font-bold text-white uppercase">
                Seleccionar Liga
              </Text>
              <Pressable onPress={() => setLeagueModalOpen(false)}>
                <Text className="text-slate-400 font-bold text-base">✕</Text>
              </Pressable>
            </View>
            <ScrollView className="max-h-96">
              <Pressable
                onPress={() => {
                  setSelectedLeague('all');
                  setLeagueModalOpen(false);
                }}
                className={`px-4 py-3 rounded-xl mb-1.5 ${
                  selectedLeague === 'all'
                    ? 'bg-purple-500/20 border border-purple-500/40'
                    : 'bg-slate-950/60 border border-slate-800'
                }`}
              >
                <Text className="text-sm font-semibold text-white">Todas las Ligas</Text>
              </Pressable>
              {availableLeagues.map((league) => (
                <Pressable
                  key={league}
                  onPress={() => {
                    setSelectedLeague(league);
                    setLeagueModalOpen(false);
                  }}
                  className={`px-4 py-3 rounded-xl mb-1.5 ${
                    selectedLeague === league
                      ? 'bg-purple-500/20 border border-purple-500/40'
                      : 'bg-slate-950/60 border border-slate-800'
                  }`}
                >
                  <Text className="text-sm text-slate-200">{league}</Text>
                </Pressable>
              ))}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </AppShell>
  );
}
