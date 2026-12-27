import React, { useMemo } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AppShell, isClubTeamSlug } from '../components/AppShell';
import { TeamLogo } from '../components/TeamLogo';
import { useFilter } from '../context/FilterContext';
import { classificationData, clubData } from '../data/basketballData';
import type { AppNavigationProp } from '../navigation/types';
import { matchesCategoryGender } from '../utils/basketball';

export function ClassificationScreen() {
  const navigation = useNavigation<AppNavigationProp>();
  const { selectedCategoryGender } = useFilter();

  const filteredGroups = useMemo(
    () =>
      classificationData.filter((g) =>
        matchesCategoryGender(g, selectedCategoryGender)
      ),
    [selectedCategoryGender]
  );

  return (
    <AppShell activeRoute="Classification">
      <View className="gap-8">
        {/* HEADER */}
        <View className="border-b border-slate-800 pb-6">
          <Text className="text-xs font-bold uppercase tracking-wider text-purple-400">
            Liga Regional Oficial
          </Text>
          <Text className="text-3xl sm:text-4xl text-white font-bold uppercase tracking-tight">
            Tabla de Clasificación
          </Text>
          <Text className="text-slate-400 text-sm mt-1">
            Consulta las posiciones oficiales, victorias, derrotas y dinámica de los
            grupos del {clubData.name}.
          </Text>
        </View>

        {filteredGroups.length === 0 ? (
          <View className="bg-slate-900 border border-slate-800 rounded-3xl p-10 items-center gap-2">
            <Text className="text-3xl">🏀</Text>
            <Text className="text-lg font-bold text-white">
              Sin clasificaciones en este filtro
            </Text>
            <Text className="text-sm text-slate-400 text-center">
              No se encontraron clasificaciones para la categoría seleccionada.
            </Text>
          </View>
        ) : (
          <View className="gap-8">
            {filteredGroups.map((group) => {
              const ownTeam = group.teams.find((t) => t.team === group.team);
              return (
                <View
                  key={`${group.league_title}-${group.team}`}
                  className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden"
                >
                  {/* Group Header */}
                  <View className="p-5 border-b border-slate-800 bg-slate-950/60 flex-row flex-wrap items-center justify-between gap-3">
                    <View className="flex-1">
                      <Text className="text-xs font-bold uppercase tracking-wider text-purple-400 mb-1">
                        Categoría {group.category} {group.gender}
                      </Text>
                      <Text className="text-lg text-white font-bold uppercase">
                        🏆 {group.league_title}
                      </Text>
                    </View>
                    <View className="bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-2xl">
                      <Text className="text-xs text-slate-300">
                        {group.max_pj > 0
                          ? `Jornada ${group.max_pj}`
                          : 'Pendiente de inicio'}
                      </Text>
                    </View>
                  </View>

                  {/* Table */}
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ flexGrow: 1 }}
                  >
                    <View className="min-w-[680px] w-full">
                      <View className="flex-row items-center bg-slate-950 px-4 py-3 border-b border-slate-800">
                        <Text className="w-12 text-center text-xs font-semibold text-slate-400 uppercase">
                          Pos
                        </Text>
                        <Text className="flex-1 min-w-[220px] text-xs font-semibold text-slate-400 uppercase">
                          Equipo
                        </Text>
                        <Text className="w-12 text-center text-xs font-semibold text-slate-400 uppercase">
                          PJ
                        </Text>
                        <Text className="w-12 text-center text-xs font-bold text-emerald-400 uppercase">
                          V
                        </Text>
                        <Text className="w-12 text-center text-xs font-bold text-red-400 uppercase">
                          D
                        </Text>
                        <Text className="w-14 text-center text-xs font-semibold text-slate-400 uppercase">
                          PF
                        </Text>
                        <Text className="w-14 text-center text-xs font-semibold text-slate-400 uppercase">
                          PC
                        </Text>
                        <Text className="w-14 text-center text-xs font-semibold text-slate-400 uppercase">
                          DIF
                        </Text>
                        <Text className="w-16 text-center text-xs font-bold text-white uppercase">
                          PTS
                        </Text>
                      </View>

                      {group.teams
                        .slice()
                        .sort((a, b) => a.position - b.position)
                        .map((row) => {
                          const isOwn = row.team
                            .toLowerCase()
                            .includes(clubData.keyword.toLowerCase());
                          const clickable = isClubTeamSlug(row.slug);
                          return (
                            <View
                              key={`${row.position}-${row.team}`}
                              className={`flex-row items-center px-4 py-3.5 border-b border-slate-800/60 ${
                                isOwn ? 'bg-purple-500/10' : ''
                              }`}
                            >
                              <View className="w-12 items-center">
                                <View
                                  className={`w-7 h-7 rounded-lg items-center justify-center ${
                                    row.position === 1
                                      ? 'bg-amber-500'
                                      : row.position === 2
                                      ? 'bg-slate-300'
                                      : row.position === 3
                                      ? 'bg-amber-700'
                                      : 'bg-slate-950 border border-slate-800'
                                  }`}
                                >
                                  <Text
                                    className={`text-xs font-bold ${
                                      row.position <= 2
                                        ? 'text-slate-950'
                                        : row.position === 3
                                        ? 'text-amber-100'
                                        : 'text-slate-400'
                                    }`}
                                  >
                                    {row.position}
                                  </Text>
                                </View>
                              </View>

                              <Pressable
                                disabled={!clickable}
                                onPress={() =>
                                  navigation.navigate('TeamDetail', { slug: row.slug })
                                }
                                className="flex-1 min-w-[220px] flex-row items-center gap-3 pr-2"
                              >
                                <TeamLogo
                                  logo={row.logo}
                                  size={32}
                                  className="border border-slate-800"
                                />
                                <View className="flex-1">
                                  <Text
                                    className={`text-sm font-bold ${
                                      isOwn ? 'text-purple-300' : 'text-white'
                                    }`}
                                    numberOfLines={1}
                                  >
                                    {row.team}
                                  </Text>
                                  <Text className="text-[11px] text-slate-400">
                                    {row.category} · {row.gender}
                                  </Text>
                                </View>
                              </Pressable>

                              <Text className="w-12 text-center text-sm text-slate-300">
                                {row.pj}
                              </Text>
                              <Text className="w-12 text-center text-sm font-bold text-emerald-400">
                                {row.v}
                              </Text>
                              <Text className="w-12 text-center text-sm font-bold text-red-400">
                                {row.d}
                              </Text>
                              <Text className="w-14 text-center text-xs text-slate-400">
                                {row.pf}
                              </Text>
                              <Text className="w-14 text-center text-xs text-slate-400">
                                {row.pc}
                              </Text>
                              <Text
                                className={`w-14 text-center text-xs font-bold ${
                                  row.dif.includes('+')
                                    ? 'text-emerald-400'
                                    : 'text-red-400'
                                }`}
                              >
                                {row.dif}
                              </Text>
                              <Text className="w-16 text-center text-lg font-bold text-white">
                                {row.points}
                              </Text>
                            </View>
                          );
                        })}
                    </View>
                  </ScrollView>

                  {/* Footer */}
                  <View className="p-4 bg-slate-950/80 border-t border-slate-800 flex-row flex-wrap items-center justify-between gap-2">
                    <Text className="text-xs text-slate-400">
                      2 puntos victoria, 0 puntos derrota
                    </Text>
                    {ownTeam ? (
                      <Pressable
                        onPress={() =>
                          navigation.navigate('Games', {
                            teamSlug: ownTeam.slug,
                            teamName: ownTeam.team,
                            leagueTitle: group.league_title,
                          })
                        }
                      >
                        <Text className="text-xs font-semibold text-purple-400">
                          Consultar calendario de {ownTeam.team} →
                        </Text>
                      </Pressable>
                    ) : null}
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </View>
    </AppShell>
  );
}
