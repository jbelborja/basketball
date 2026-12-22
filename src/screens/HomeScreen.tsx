import React, { useMemo } from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AppShell, isClubTeamSlug } from '../components/AppShell';
import { useFilter } from '../context/FilterContext';
import {
  classificationData,
  clubData,
  gamesData,
  teamsData,
} from '../data/basketballData';
import type { AppNavigationProp } from '../navigation/types';
import {
  formatDateES,
  isGameFinished,
  matchesCategoryGender,
  resolveTeamLogo,
} from '../utils/basketball';

export function HomeScreen() {
  const navigation = useNavigation<AppNavigationProp>();
  const { selectedCategoryGender } = useFilter();

  const filteredGames = useMemo(
    () => gamesData.filter((g) => matchesCategoryGender(g, selectedCategoryGender)),
    [selectedCategoryGender]
  );

  const featuredUpcoming = useMemo(
    () => filteredGames.find((g) => !isGameFinished(g)) ?? filteredGames[0],
    [filteredGames]
  );

  const lastFinished = useMemo(
    () => filteredGames.find((g) => isGameFinished(g)) ?? filteredGames[0],
    [filteredGames]
  );

  const firstLeague = useMemo(
    () =>
      classificationData.find((c) => matchesCategoryGender(c, selectedCategoryGender)) ??
      classificationData[0],
    [selectedCategoryGender]
  );

  const filteredTeams = useMemo(
    () => teamsData.filter((t) => matchesCategoryGender(t, selectedCategoryGender)),
    [selectedCategoryGender]
  );

  return (
    <AppShell activeRoute="Home">
      <View className="gap-10">
        {/* HERO SECTION */}
        <View className="rounded-3xl bg-slate-950 border border-slate-800 p-6 sm:p-10 gap-8">
          <View className="flex-col lg:flex-row gap-8 items-stretch">
            {/* Left Hero Text */}
            <View className="flex-1 gap-5 justify-center">
              <View className="self-start flex-row items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30">
                <View className="w-2 h-2 rounded-full bg-purple-500" />
                <Text className="text-purple-400 text-xs font-bold uppercase tracking-widest">
                  {clubData.name} · Temporada Oficial
                </Text>
              </View>

              <Text className="text-4xl sm:text-6xl font-bold uppercase tracking-tight text-white">
                Pasión, Garra{' '}
                <Text className="text-purple-400">#ColmeWin</Text>
              </Text>

              <Text className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
                Bienvenido al portal oficial del {clubData.name}. Sigue a nuestros equipos
                senior y cantera, consulta las actas de cada partido, clasificaciones
                federadas y la actualidad de nuestro club.
              </Text>

              <View className="flex-row flex-wrap gap-3 pt-1">
                <Pressable
                  onPress={() => navigation.navigate('Games')}
                  className="bg-purple-600 px-6 py-3.5 rounded-xl"
                >
                  <Text className="text-white font-bold text-xs uppercase tracking-wider">
                    📅 Ver Calendario
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => navigation.navigate('Classification')}
                  className="bg-slate-800 border border-slate-700 px-6 py-3.5 rounded-xl"
                >
                  <Text className="text-slate-200 font-bold text-xs uppercase tracking-wider">
                    📊 Clasificación
                  </Text>
                </Pressable>
              </View>
            </View>

            {/* Right Featured Match Card */}
            {featuredUpcoming ? (
              <View className="lg:w-[420px] bg-slate-900 rounded-2xl border border-slate-700/60 p-5 gap-4">
                <View className="flex-row items-center justify-between border-b border-slate-800 pb-3">
                  <Text className="text-xs font-bold text-purple-400 uppercase tracking-wider">
                    ● Próximo Encuentro
                  </Text>
                  <Text className="text-xs text-slate-400 font-medium">
                    {featuredUpcoming.category} {featuredUpcoming.gender}
                  </Text>
                </View>

                <View className="flex-row items-center justify-between gap-3 py-2">
                  <Pressable
                    disabled={!isClubTeamSlug(featuredUpcoming.home_slug)}
                    onPress={() =>
                      navigation.navigate('TeamDetail', { slug: featuredUpcoming.home_slug })
                    }
                    className="flex-1 items-center gap-1.5"
                  >
                    <Image
                      source={resolveTeamLogo(featuredUpcoming.home_logo)}
                      className="w-14 h-14 rounded-full border-2 border-slate-700"
                      resizeMode="cover"
                    />
                    <Text
                      className="font-bold text-white text-xs text-center"
                      numberOfLines={2}
                    >
                      {featuredUpcoming.home}
                    </Text>
                    <Text className="text-[10px] text-slate-400">Local</Text>
                  </Pressable>

                  <View className="items-center px-2">
                    <View className="bg-purple-500/10 px-3 py-1 rounded-xl border border-purple-500/20">
                      <Text className="text-xl font-bold text-purple-400">VS</Text>
                    </View>
                    <Text className="text-[10px] text-slate-400 font-semibold mt-2 text-center">
                      {formatDateES(featuredUpcoming.date)}
                      {featuredUpcoming.time ? ` · ${featuredUpcoming.time}` : ''}
                    </Text>
                  </View>

                  <Pressable
                    disabled={!isClubTeamSlug(featuredUpcoming.away_slug)}
                    onPress={() =>
                      navigation.navigate('TeamDetail', { slug: featuredUpcoming.away_slug })
                    }
                    className="flex-1 items-center gap-1.5"
                  >
                    <Image
                      source={resolveTeamLogo(featuredUpcoming.away_logo)}
                      className="w-14 h-14 rounded-full border-2 border-slate-700"
                      resizeMode="cover"
                    />
                    <Text
                      className="font-bold text-white text-xs text-center"
                      numberOfLines={2}
                    >
                      {featuredUpcoming.away}
                    </Text>
                    <Text className="text-[10px] text-slate-400">Visitante</Text>
                  </Pressable>
                </View>

                <Pressable
                  onPress={() =>
                    navigation.navigate('VenueDetail', { slug: featuredUpcoming.venue_slug })
                  }
                  className="bg-slate-950/70 rounded-xl p-3 border border-slate-800"
                >
                  <Text className="text-xs text-slate-300 text-center" numberOfLines={1}>
                    📍 {featuredUpcoming.venue_title || featuredUpcoming.venue}
                  </Text>
                </Pressable>

                <Pressable
                  onPress={() =>
                    navigation.navigate('GameDetail', { slug: featuredUpcoming.slug })
                  }
                  className="bg-slate-800 py-2.5 rounded-xl items-center"
                >
                  <Text className="text-white font-bold text-xs uppercase tracking-wider">
                    Ficha del Partido →
                  </Text>
                </Pressable>
              </View>
            ) : null}
          </View>
        </View>

        {/* LATEST RESULT + MINI STANDINGS */}
        <View className="flex-col lg:flex-row gap-8">
          {/* Latest Result */}
          {lastFinished ? (
            <View className="flex-1 bg-slate-900 border border-slate-800 rounded-3xl p-6 gap-5">
              <View className="flex-row items-center justify-between border-b border-slate-800 pb-4">
                <View>
                  <Text className="text-xs font-bold uppercase tracking-wider text-purple-400">
                    Competición Oficial
                  </Text>
                  <Text className="text-2xl text-white font-bold">
                    {lastFinished.category} {lastFinished.gender}
                  </Text>
                </View>
                <View
                  className={`px-2.5 py-1 rounded-full border ${
                    isGameFinished(lastFinished)
                      ? 'bg-emerald-500/20 border-emerald-500/30'
                      : 'bg-blue-500/20 border-blue-500/30'
                  }`}
                >
                  <Text
                    className={`text-xs font-bold ${
                      isGameFinished(lastFinished) ? 'text-emerald-400' : 'text-blue-400'
                    }`}
                  >
                    {lastFinished.status}
                  </Text>
                </View>
              </View>

              <View className="bg-slate-950/70 rounded-2xl p-5 border border-slate-800/80">
                <View className="flex-row items-center justify-between gap-3">
                  <View className="flex-1 items-center gap-2">
                    <Image
                      source={resolveTeamLogo(lastFinished.home_logo)}
                      className="w-12 h-12 rounded-full border-2 border-purple-500"
                      resizeMode="cover"
                    />
                    <Text className="text-sm font-bold text-white text-center" numberOfLines={2}>
                      {lastFinished.home}
                    </Text>
                    <Text className="text-[10px] text-slate-400">Local</Text>
                  </View>

                  <View className="items-center px-3">
                    {lastFinished.home_score != null && lastFinished.away_score != null ? (
                      <>
                        <Text className="text-3xl font-bold text-white">
                          {lastFinished.home_score} - {lastFinished.away_score}
                        </Text>
                        <Text className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mt-1">
                          Marcador Final
                        </Text>
                      </>
                    ) : (
                      <>
                        <Text className="text-2xl font-bold text-purple-400">VS</Text>
                        <Text className="text-[10px] text-slate-400 mt-1">
                          {formatDateES(lastFinished.date)}
                        </Text>
                      </>
                    )}
                  </View>

                  <View className="flex-1 items-center gap-2">
                    <Image
                      source={resolveTeamLogo(lastFinished.away_logo)}
                      className="w-12 h-12 rounded-full border-2 border-slate-700"
                      resizeMode="cover"
                    />
                    <Text className="text-sm font-bold text-white text-center" numberOfLines={2}>
                      {lastFinished.away}
                    </Text>
                    <Text className="text-[10px] text-slate-400">Visitante</Text>
                  </View>
                </View>
              </View>

              <View className="flex-row items-center justify-between bg-slate-800/50 rounded-xl p-4 border border-slate-700/60 gap-2">
                <Pressable
                  onPress={() =>
                    navigation.navigate('VenueDetail', { slug: lastFinished.venue_slug })
                  }
                  className="flex-1"
                >
                  <Text className="text-xs text-slate-300" numberOfLines={1}>
                    📍 <Text className="font-bold text-purple-400">Pabellón:</Text>{' '}
                    {lastFinished.venue_title || lastFinished.venue}
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() =>
                    navigation.navigate('GameDetail', { slug: lastFinished.slug })
                  }
                >
                  <Text className="text-xs font-bold text-purple-400">Ficha Completa →</Text>
                </Pressable>
              </View>
            </View>
          ) : null}

          {/* Mini Standings */}
          {firstLeague ? (
            <View className="lg:w-[440px] bg-slate-900 border border-slate-800 rounded-3xl p-6 gap-4">
              <View className="flex-row items-center justify-between border-b border-slate-800 pb-4">
                <View className="flex-1 pr-2">
                  <Text
                    className="text-xs font-bold uppercase tracking-wider text-purple-400"
                    numberOfLines={1}
                  >
                    {firstLeague.league_title}
                  </Text>
                  <Text className="text-2xl text-white font-bold">Clasificación</Text>
                </View>
                <Pressable onPress={() => navigation.navigate('Classification')}>
                  <Text className="text-xs font-bold text-slate-400">Ver Todo →</Text>
                </Pressable>
              </View>

              <View className="gap-2.5">
                {firstLeague.teams.slice(0, 5).map((row) => (
                  <View
                    key={`${row.position}-${row.team}`}
                    className="flex-row items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800"
                  >
                    <View className="flex-row items-center gap-3 flex-1 pr-2">
                      <View className="w-6 h-6 rounded-full bg-slate-800 items-center justify-center">
                        <Text className="text-xs font-bold text-amber-400">
                          {row.position}
                        </Text>
                      </View>
                      <Image
                        source={resolveTeamLogo(row.logo)}
                        className="w-8 h-8 rounded-full"
                        resizeMode="cover"
                      />
                      <View className="flex-1">
                        <Text className="text-xs font-bold text-white" numberOfLines={1}>
                          {row.team}
                        </Text>
                        <Text className="text-[10px] text-slate-400">
                          {row.category} · {row.v}V - {row.d}D
                        </Text>
                      </View>
                    </View>
                    <View className="items-end">
                      <Text className="text-base font-bold text-white">{row.points}</Text>
                      <Text className="text-[9px] text-slate-500 uppercase">PTS</Text>
                    </View>
                  </View>
                ))}
              </View>

              <Pressable
                onPress={() => navigation.navigate('Classification')}
                className="pt-3 border-t border-slate-800 items-center"
              >
                <Text className="text-xs font-bold text-purple-400 uppercase tracking-wider">
                  Consultar todas las categorías →
                </Text>
              </Pressable>
            </View>
          ) : null}
        </View>

        {/* TEAMS SHOWCASE */}
        <View className="gap-5">
          <View className="flex-row items-end justify-between border-b border-slate-800 pb-4">
            <View>
              <Text className="text-xs font-bold uppercase tracking-wider text-purple-400">
                Nuestras Secciones
              </Text>
              <Text className="text-2xl sm:text-3xl text-white font-bold uppercase">
                Equipos del Club
              </Text>
            </View>
            <Pressable onPress={() => navigation.navigate('Teams')}>
              <Text className="text-xs sm:text-sm font-bold text-slate-400">
                Ver todos →
              </Text>
            </Pressable>
          </View>

          <View className="flex-row flex-wrap gap-4">
            {filteredTeams.slice(0, 6).map((team) => (
              <Pressable
                key={team.slug}
                onPress={() => navigation.navigate('TeamDetail', { slug: team.slug })}
                className="w-full md:w-[48%] lg:w-[31.5%] bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden"
              >
                <View className="bg-slate-950 p-5 items-center border-b border-slate-800 relative">
                  <Image
                    source={resolveTeamLogo(team.logo)}
                    className="w-20 h-20 rounded-full border-2 border-slate-800"
                    resizeMode="cover"
                  />
                  <View className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700">
                    <Text className="text-[10px] font-bold uppercase text-purple-400">
                      {team.category}
                    </Text>
                  </View>
                </View>

                <View className="p-5 gap-3">
                  <View>
                    <Text className="text-xl text-white font-bold">{team.name}</Text>
                    <Text className="text-xs text-slate-400 capitalize mt-0.5">
                      {team.category} · {team.gender}
                    </Text>
                  </View>

                  <View className="flex-row bg-slate-950/60 p-3 rounded-xl border border-slate-800 gap-2">
                    <View className="flex-1 items-center">
                      <Text className="text-[10px] text-slate-500 uppercase">Pabellón</Text>
                      <Text className="text-xs font-semibold text-slate-300" numberOfLines={1}>
                        {team.venue || clubData.venue}
                      </Text>
                    </View>
                    <View className="flex-1 items-center">
                      <Text className="text-[10px] text-slate-500 uppercase">Entrenador</Text>
                      <Text className="text-xs font-semibold text-slate-300" numberOfLines={1}>
                        {team.coach}
                      </Text>
                    </View>
                  </View>

                  <View className="bg-slate-800/80 py-2.5 rounded-xl items-center">
                    <Text className="text-slate-200 font-bold text-xs uppercase tracking-wider">
                      Ver Ficha del Equipo
                    </Text>
                  </View>
                </View>
              </Pressable>
            ))}
          </View>
        </View>

        {/* CLUB INFO CARDS */}
        <View className="gap-5">
          <View className="border-b border-slate-800 pb-4">
            <Text className="text-xs font-bold uppercase tracking-wider text-purple-400">
              Actualidad
            </Text>
            <Text className="text-2xl sm:text-3xl text-white font-bold uppercase">
              Información Oficial
            </Text>
          </View>

          <View className="flex-col md:flex-row gap-4">
            <Pressable
              onPress={() => navigation.navigate('Games')}
              className="flex-1 bg-slate-900 border border-slate-800 rounded-3xl p-6 gap-3"
            >
              <Text className="text-xs text-purple-400 font-bold uppercase">
                Sincronización Oficial
              </Text>
              <Text className="text-lg text-white font-bold">
                Calendario y Clasificaciones Oficiales
              </Text>
              <Text className="text-sm text-slate-400 leading-relaxed">
                Resultados y actas actualizadas directamente desde la competición oficial
                para todas nuestras categorías.
              </Text>
              <Text className="text-xs font-bold text-purple-400">Consultar partidos →</Text>
            </Pressable>

            <Pressable
              onPress={() => navigation.navigate('Teams')}
              className="flex-1 bg-slate-900 border border-slate-800 rounded-3xl p-6 gap-3"
            >
              <Text className="text-xs text-blue-400 font-bold uppercase">Cantera</Text>
              <Text className="text-lg text-white font-bold">
                Equipos y Cantera del {clubData.name}
              </Text>
              <Text className="text-sm text-slate-400 leading-relaxed">
                Información completa de los {teamsData.length} equipos federados del club,
                desde categorías de formación hasta Senior.
              </Text>
              <Text className="text-xs font-bold text-purple-400">Ver equipos →</Text>
            </Pressable>

            <Pressable
              onPress={() =>
                navigation.navigate('VenueDetail', { slug: clubData.venue_slug })
              }
              className="flex-1 bg-slate-900 border border-slate-800 rounded-3xl p-6 gap-3"
            >
              <Text className="text-xs text-emerald-400 font-bold uppercase">
                Instalaciones
              </Text>
              <Text className="text-lg text-white font-bold">{clubData.venue}</Text>
              <Text className="text-sm text-slate-400 leading-relaxed">
                Sede oficial de nuestros partidos como local en {clubData.venue_address}.
              </Text>
              <Text className="text-xs font-bold text-purple-400">Ver pabellón →</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </AppShell>
  );
}
