import React, { useMemo } from 'react';
import { Linking, Platform, Pressable, Text, View } from 'react-native';
import { useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import { AppShell } from '../components/AppShell';
import { MatchCard } from '../components/MatchCard';
import { gamesData, getVenueBySlug } from '../data/basketballData';
import type { RootStackParamList } from '../navigation/types';

export function VenueDetailScreen() {
  const route = useRoute<RouteProp<RootStackParamList, 'VenueDetail'>>();
  const venue = getVenueBySlug(route.params.slug);

  const venueGames = useMemo(() => {
    if (!venue) return [];
    return gamesData
      .filter((g) => g.venue_slug === venue.slug)
      .slice()
      .sort((a, b) => a.weight - b.weight);
  }, [venue]);

  if (!venue) {
    return (
      <AppShell showBack backLabel="Volver a Pabellones">
        <View className="bg-slate-900 border border-slate-800 rounded-3xl p-10 items-center">
          <Text className="text-xl font-bold text-white">Pabellón no encontrado</Text>
        </View>
      </AppShell>
    );
  }

  return (
    <AppShell showBack backLabel="Volver a Pabellones">
      <View className="gap-8">
        {/* HEADER */}
        <View className="border-b border-slate-800 pb-6 gap-4">
          <View className="flex-row items-center justify-between flex-wrap gap-2">
            <View className="px-3 py-1 rounded-full bg-slate-950 border border-slate-800">
              <Text className="text-xs text-slate-300 font-semibold">
                🏀 {venue.matches_count} Partido(s) programado(s)
              </Text>
            </View>
          </View>

          <Text className="text-3xl sm:text-5xl text-white font-bold uppercase tracking-tight">
            {venue.title}
          </Text>

          <View className="flex-row flex-wrap items-center gap-4">
            <Text className="text-sm text-slate-300 flex-1">
              📍 <Text className="font-bold text-white">Dirección:</Text> {venue.address}
            </Text>
            <Pressable
              onPress={() => Linking.openURL(venue.maps_direct)}
              className="bg-purple-600 px-4 py-2 rounded-xl"
            >
              <Text className="text-white font-bold text-xs uppercase">
                Abrir en Google Maps ↗
              </Text>
            </Pressable>
          </View>
        </View>

        {/* MAP CARD */}
        <View className="bg-slate-900 border border-slate-800 rounded-3xl p-4 gap-3">
          <View className="flex-row items-center justify-between px-2">
            <Text className="text-xs text-slate-400 font-semibold">
              Mapa Interactivo Google Maps
            </Text>
            <Text className="text-xs text-emerald-400 font-semibold">
              ● Ubicación Oficial
            </Text>
          </View>

          {Platform.OS === 'web' ? (
            <View className="w-full h-[360px] rounded-2xl overflow-hidden border border-slate-800 bg-slate-950">
              {React.createElement('iframe', {
                src: venue.maps_embed,
                width: '100%',
                height: '100%',
                style: { border: 0 },
                loading: 'lazy',
                title: `Google Maps - ${venue.title}`,
              })}
            </View>
          ) : (
            <Pressable
              onPress={() => Linking.openURL(venue.maps_direct)}
              className="bg-slate-950 border border-slate-800 rounded-2xl p-6 items-center gap-3"
            >
              <Text className="text-3xl">🗺️</Text>
              <Text className="text-sm font-bold text-white text-center">
                {venue.address}
              </Text>
              <View className="bg-purple-600 px-5 py-2.5 rounded-xl">
                <Text className="text-xs font-bold text-white uppercase">
                  Ver Ubicación en Google Maps ↗
                </Text>
              </View>
            </Pressable>
          )}
        </View>

        {/* MATCHES AT THIS VENUE */}
        <View className="gap-4">
          <Text className="text-2xl text-white font-bold uppercase">
            🏀 Partidos en {venue.title}
          </Text>

          {venueGames.length === 0 ? (
            <View className="bg-slate-900 border border-slate-800 rounded-3xl p-8 items-center">
              <Text className="text-slate-400 text-sm">
                No se encontraron partidos registrados en esta ubicación.
              </Text>
            </View>
          ) : (
            <View className="gap-4">
              {venueGames.map((game) => (
                <MatchCard key={game.id} game={game} />
              ))}
            </View>
          )}
        </View>
      </View>
    </AppShell>
  );
}
