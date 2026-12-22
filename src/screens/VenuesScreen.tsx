import React, { useMemo, useState } from 'react';
import { Linking, Pressable, Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AppShell } from '../components/AppShell';
import { clubData, venuesData } from '../data/basketballData';
import type { AppNavigationProp } from '../navigation/types';

export function VenuesScreen() {
  const navigation = useNavigation<AppNavigationProp>();
  const [query, setQuery] = useState('');

  const filteredVenues = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return venuesData;
    return venuesData.filter((v) =>
      `${v.title} ${v.address}`.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <AppShell activeRoute="Venues">
      <View className="gap-6">
        {/* HEADER */}
        <View className="flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-6">
          <View className="flex-1">
            <Text className="text-xs font-bold uppercase tracking-wider text-purple-400">
              Guía de Canchas y Ubicaciones
            </Text>
            <Text className="text-3xl sm:text-4xl text-white font-bold uppercase tracking-tight">
              Instalaciones & Pabellones
            </Text>
            <Text className="text-slate-400 text-sm mt-1">
              Ubicaciones oficiales con mapa de Google Maps para todos los partidos del{' '}
              {clubData.name}.
            </Text>
          </View>

          <View className="w-full md:w-72">
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Buscar pabellón o municipio..."
              placeholderTextColor="#64748b"
              className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-2.5 text-xs text-white"
            />
          </View>
        </View>

        <Text className="text-xs text-slate-400">
          Mostrando {filteredVenues.length} pabellón(es)
        </Text>

        {/* VENUES GRID */}
        <View className="flex-row flex-wrap gap-5">
          {filteredVenues.map((venue) => (
            <View
              key={venue.slug}
              className="w-full md:w-[48%] lg:w-[31.5%] bg-slate-900 border border-slate-800 rounded-3xl p-5 justify-between gap-4"
            >
              <View className="gap-3">
                <View className="flex-row items-start justify-between gap-2 border-b border-slate-800/80 pb-3">
                  <Text className="text-lg text-white font-bold flex-1" numberOfLines={2}>
                    {venue.title}
                  </Text>
                  <View className="px-2.5 py-1 rounded-full bg-slate-950 border border-slate-800">
                    <Text className="text-[11px] font-bold text-purple-400">
                      {venue.matches_count} Partido(s)
                    </Text>
                  </View>
                </View>

                <Text className="text-xs text-slate-400 leading-relaxed">
                  📍 {venue.address}
                </Text>
              </View>

              <View className="flex-row items-center gap-2 pt-2">
                <Pressable
                  onPress={() =>
                    navigation.navigate('VenueDetail', { slug: venue.slug })
                  }
                  className="flex-1 bg-slate-800 py-2.5 rounded-xl items-center"
                >
                  <Text className="text-slate-200 font-bold text-xs uppercase tracking-wider">
                    Ver Pabellón & Mapa →
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => Linking.openURL(venue.maps_direct)}
                  className="bg-slate-950 border border-slate-800 px-3 py-2.5 rounded-xl"
                >
                  <Text className="text-purple-400 font-bold text-xs">📍 Maps</Text>
                </Pressable>
              </View>
            </View>
          ))}
        </View>
      </View>
    </AppShell>
  );
}
