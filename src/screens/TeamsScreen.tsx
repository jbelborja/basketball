import React, { useMemo } from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AppShell } from '../components/AppShell';
import { useFilter } from '../context/FilterContext';
import { gamesData, teamsData } from '../data/basketballData';
import type { AppNavigationProp } from '../navigation/types';
import {
  computeTeamRecord,
  matchesCategoryGender,
  resolveTeamLogo,
} from '../utils/basketball';

export function TeamsScreen() {
  const navigation = useNavigation<AppNavigationProp>();
  const { selectedCategoryGender } = useFilter();

  const filteredTeams = useMemo(
    () => teamsData.filter((t) => matchesCategoryGender(t, selectedCategoryGender)),
    [selectedCategoryGender]
  );

  return (
    <AppShell activeRoute="Teams">
      <View className="gap-8">
        {/* HEADER */}
        <View className="border-b border-slate-800 pb-6">
          <Text className="text-xs font-bold uppercase tracking-wider text-purple-400">
            Cantera y Primer Equipo
          </Text>
          <Text className="text-3xl sm:text-4xl text-white font-bold uppercase tracking-tight">
            Nuestros Equipos
          </Text>
          <Text className="text-slate-400 text-sm mt-1">
            Conoce todas las secciones que defienden los colores del club en las
            competiciones federadas.
          </Text>
        </View>

        {filteredTeams.length === 0 ? (
          <View className="bg-slate-900 border border-slate-800 rounded-3xl p-10 items-center gap-2">
            <Text className="text-3xl">🏀</Text>
            <Text className="text-lg font-bold text-white">Sin equipos en este filtro</Text>
          </View>
        ) : (
          <View className="flex-row flex-wrap gap-6">
            {filteredTeams.map((team) => {
              const record = computeTeamRecord(team.slug, gamesData);
              return (
                <Pressable
                  key={team.slug}
                  onPress={() => navigation.navigate('TeamDetail', { slug: team.slug })}
                  className="w-full md:w-[48%] lg:w-[31.5%] bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden justify-between"
                >
                  <View>
                    {/* Crest Header */}
                    <View className="bg-slate-950 p-7 items-center border-b border-slate-800/80 relative">
                      <Image
                        source={resolveTeamLogo(team.logo)}
                        className="w-28 h-28 rounded-full border-4 border-slate-800"
                        resizeMode="cover"
                      />
                      <View className="absolute top-4 right-4 px-3 py-1 rounded-full bg-slate-900 border border-slate-800">
                        <Text className="text-xs font-bold uppercase text-purple-400">
                          {team.category}
                        </Text>
                      </View>
                    </View>

                    {/* Body */}
                    <View className="p-6 gap-4">
                      <View>
                        <Text className="text-2xl text-white font-bold">{team.name}</Text>
                        <Text className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-1">
                          {team.category} · {team.gender}
                        </Text>
                        {team.league_title ? (
                          <Text className="text-xs text-slate-500 mt-1">
                            {team.league_title}
                          </Text>
                        ) : null}
                      </View>

                      <Text className="text-sm text-slate-400 leading-relaxed">
                        {team.description}
                      </Text>

                      <View className="gap-2.5 bg-slate-950/70 p-4 rounded-2xl border border-slate-800/80">
                        <View className="flex-row items-center justify-between gap-2">
                          <Text className="text-xs text-slate-400">Entrenador:</Text>
                          <Text className="text-xs font-bold text-slate-200" numberOfLines={1}>
                            {team.coach}
                          </Text>
                        </View>
                        <View className="flex-row items-center justify-between gap-2">
                          <Text className="text-xs text-slate-400">Pabellón:</Text>
                          <Text
                            className="text-xs font-semibold text-slate-300 flex-1 text-right"
                            numberOfLines={1}
                          >
                            {team.venue}
                          </Text>
                        </View>
                        <View className="flex-row items-center justify-between gap-2">
                          <Text className="text-xs text-slate-400">Balance:</Text>
                          <Text className="text-sm font-bold text-emerald-400">
                            {record.wins}V - {record.losses}D
                          </Text>
                        </View>
                      </View>
                    </View>
                  </View>

                  <View className="px-6 pb-6">
                    <View className="bg-slate-800 py-3 rounded-xl items-center">
                      <Text className="text-slate-200 font-bold text-xs uppercase tracking-wider">
                        Ver Detalle del Equipo →
                      </Text>
                    </View>
                  </View>
                </Pressable>
              );
            })}
          </View>
        )}
      </View>
    </AppShell>
  );
}
