import React, { useMemo, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { AppNavigationProp } from '../navigation/types';
import { clubData, gamesData, teamSlugsSet } from '../data/basketballData';
import { useFilter } from '../context/FilterContext';
import { formatDateES, isGameFinished } from '../utils/basketball';
import { TeamLogo } from './TeamLogo';

type TopRouteName = 'Home' | 'Games' | 'Classification' | 'Teams' | 'Venues';

interface AppShellProps {
  activeRoute?: TopRouteName;
  showBack?: boolean;
  backLabel?: string;
  children: React.ReactNode;
}

const NAV_ITEMS: Array<{ route: TopRouteName; label: string }> = [
  { route: 'Home', label: 'Inicio' },
  { route: 'Games', label: 'Calendario' },
  { route: 'Classification', label: 'Clasificación' },
  { route: 'Teams', label: 'Equipos' },
  { route: 'Venues', label: 'Pabellones' },
];

export function AppShell({
  activeRoute,
  showBack = false,
  backLabel = 'Volver',
  children,
}: AppShellProps) {
  const navigation = useNavigation<AppNavigationProp>();
  const {
    selectedCategoryGender,
    setSelectedCategoryGender,
    categoryGenderOptions,
    selectedLabel,
  } = useFilter();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [filterModalOpen, setFilterModalOpen] = useState(false);

  const lastFinished = useMemo(
    () => gamesData.find((g) => isGameFinished(g)),
    []
  );
  const nextUpcoming = useMemo(
    () => gamesData.find((g) => !isGameFinished(g)),
    []
  );

  const navigateTo = (route: TopRouteName) => {
    setMobileMenuOpen(false);
    navigation.navigate(route);
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-900" edges={['top']}>
      {/* TOP TICKER BAR */}
      <View className="bg-slate-950 border-b border-slate-800 px-4 py-2">
        <View className="max-w-7xl w-full self-center flex-row flex-wrap items-center justify-between gap-2">
          <View className="flex-row items-center gap-2 flex-wrap flex-1">
            <View className="px-2 py-0.5 rounded bg-purple-500/20 border border-purple-500/30">
              <Text className="text-[10px] font-bold text-purple-400 uppercase">
                {clubData.name}
              </Text>
            </View>
            {lastFinished ? (
              <Pressable
                onPress={() =>
                  navigation.navigate('GameDetail', { slug: lastFinished.slug })
                }
                className="flex-1 min-w-0"
              >
                <Text className="text-xs text-slate-300 font-medium" numberOfLines={1}>
                  {lastFinished.home} {lastFinished.home_score} - {lastFinished.away_score}{' '}
                  {lastFinished.away}
                </Text>
              </Pressable>
            ) : (
              <Text className="text-xs text-slate-300 font-medium">
                Federación de Baloncesto de Madrid
              </Text>
            )}
          </View>

          {nextUpcoming ? (
            <Pressable
              onPress={() =>
                navigation.navigate('GameDetail', { slug: nextUpcoming.slug })
              }
              className="hidden md:flex flex-row items-center gap-1"
            >
              <Text className="text-xs text-slate-400">
                Próximo: {formatDateES(nextUpcoming.date)} ({nextUpcoming.home} vs{' '}
                {nextUpcoming.away})
              </Text>
              <Text className="text-xs text-purple-400 font-semibold">Ficha →</Text>
            </Pressable>
          ) : null}
        </View>
      </View>

      {/* MAIN HEADER */}
      <View className="bg-slate-900 border-b border-slate-800 px-4 py-3 z-40">
        <View className="max-w-7xl w-full self-center flex-row items-center justify-between gap-3">
          {/* Brand Logo */}
          <Pressable
            onPress={() => navigateTo('Home')}
            className="flex-row items-center gap-2.5 sm:gap-3 flex-1 lg:flex-initial min-w-0"
          >
            <View className="relative flex-shrink-0">
              <TeamLogo
                logo={clubData.logo}
                size={44}
                className="border-2 border-purple-500"
              />
              <View className="absolute -bottom-1 -right-1 bg-purple-500 px-1.5 py-0.5 rounded">
                <Text className="text-[8px] font-extrabold text-white uppercase">CB</Text>
              </View>
            </View>
            <View className="flex-1 lg:flex-initial min-w-0">
              <Text
                className="text-base sm:text-xl font-bold uppercase tracking-wider text-white"
                numberOfLines={1}
              >
                {clubData.name}
              </Text>
              <Text
                className="text-[10px] font-semibold tracking-widest uppercase text-purple-300"
                numberOfLines={1}
              >
                #ColmeWin · Pasión por el baloncesto
              </Text>
            </View>
          </Pressable>

          {/* Desktop Nav Links */}
          <View className="hidden lg:flex flex-row items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active = activeRoute === item.route;
              return (
                <Pressable
                  key={item.route}
                  onPress={() => navigateTo(item.route)}
                  className={`px-3.5 py-2 rounded-lg ${
                    active ? 'bg-slate-800/80' : 'hover:bg-slate-800/50'
                  }`}
                >
                  <Text
                    className={`text-sm font-semibold ${
                      active ? 'text-purple-400 font-bold' : 'text-slate-300'
                    }`}
                  >
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Right Filter Button + Mobile Menu Button */}
          <View className="flex-row items-center gap-2">
            <Pressable
              onPress={() => setFilterModalOpen(true)}
              className="hidden sm:flex flex-row items-center gap-2 bg-slate-800/80 border border-slate-700/70 px-3 py-2 rounded-xl"
            >
              <Text className="text-xs font-semibold text-slate-200" numberOfLines={1}>
                🏀 {selectedLabel}
              </Text>
              <Text className="text-[10px] text-purple-400">▼</Text>
            </Pressable>

            <Pressable
              onPress={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-lg bg-slate-800/70 border border-slate-700"
              accessibilityLabel="Abrir menú"
            >
              <Text className="text-white text-base font-bold">
                {mobileMenuOpen ? '✕' : '☰'}
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen ? (
          <View className="lg:hidden mt-3 pt-3 border-t border-slate-800 gap-1">
            {NAV_ITEMS.map((item) => {
              const active = activeRoute === item.route;
              return (
                <Pressable
                  key={item.route}
                  onPress={() => navigateTo(item.route)}
                  className={`px-3 py-2.5 rounded-xl ${
                    active ? 'bg-purple-500/20 border border-purple-500/30' : 'bg-slate-800/40'
                  }`}
                >
                  <Text
                    className={`text-sm font-semibold ${
                      active ? 'text-purple-400 font-bold' : 'text-slate-200'
                    }`}
                  >
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}
            <Pressable
              onPress={() => {
                setMobileMenuOpen(false);
                setFilterModalOpen(true);
              }}
              className="mt-2 px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 flex-row items-center justify-between"
            >
              <Text className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Filtrar por equipo
              </Text>
              <Text className="text-xs font-bold text-purple-400">{selectedLabel} ▼</Text>
            </Pressable>
          </View>
        ) : null}
      </View>

      {/* MAIN SCROLLABLE CONTENT */}
      <ScrollView
        className="flex-1 bg-slate-900"
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <View className="max-w-7xl w-full self-center px-4 sm:px-6 lg:px-8 py-6 md:py-10 flex-1">
          {showBack && navigation.canGoBack() ? (
            <Pressable
              onPress={() => navigation.goBack()}
              className="self-start mb-4 px-3 py-1.5 rounded-xl bg-slate-800/70 border border-slate-700/70 flex-row items-center gap-1.5"
            >
              <Text className="text-xs font-bold text-purple-400">← {backLabel}</Text>
            </Pressable>
          ) : null}

          {children}
        </View>

        {/* FOOTER */}
        <View className="bg-slate-950 border-t border-slate-800 mt-12 px-4 sm:px-6 lg:px-8 py-8">
          <View className="max-w-7xl w-full self-center flex-col sm:flex-row items-center justify-between gap-4">
            <View className="flex-row items-center gap-3">
              <TeamLogo logo={clubData.logo} size={32} />
              <View>
                <Text className="text-sm font-bold text-white uppercase">
                  {clubData.name}
                </Text>
                <Text className="text-xs text-slate-500">
                  {clubData.venue} · Fundado en {clubData.founded}
                </Text>
              </View>
            </View>
            <Text className="text-xs text-slate-500 text-center">
              Datos sincronizados de la Federación de Baloncesto de Madrid (FBM)
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* TEAM CATEGORY/GENDER FILTER MODAL */}
      <Modal
        visible={filterModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setFilterModalOpen(false)}
      >
        <Pressable
          onPress={() => setFilterModalOpen(false)}
          className="flex-1 bg-black/70 justify-center items-center p-4"
        >
          <Pressable
            onPress={() => {}}
            className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-3xl p-5 max-h-[80%]"
          >
            <View className="flex-row items-center justify-between pb-3 border-b border-slate-800 mb-3">
              <Text className="text-base font-bold text-white uppercase">
                Filtrar por Categoría / Género
              </Text>
              <Pressable onPress={() => setFilterModalOpen(false)} className="p-1">
                <Text className="text-slate-400 font-bold text-base">✕</Text>
              </Pressable>
            </View>

            <ScrollView className="max-h-96">
              <Pressable
                onPress={() => {
                  setSelectedCategoryGender('all');
                  setFilterModalOpen(false);
                }}
                className={`px-4 py-3 rounded-xl mb-1.5 flex-row items-center justify-between ${
                  selectedCategoryGender === 'all'
                    ? 'bg-purple-500/20 border border-purple-500/40'
                    : 'bg-slate-950/60 border border-slate-800'
                }`}
              >
                <Text
                  className={`text-sm font-semibold ${
                    selectedCategoryGender === 'all' ? 'text-purple-300' : 'text-slate-200'
                  }`}
                >
                  Todos los Equipos
                </Text>
                {selectedCategoryGender === 'all' ? (
                  <Text className="text-purple-400 font-bold">✓</Text>
                ) : null}
              </Pressable>

              {categoryGenderOptions.map((opt) => {
                const isSelected = selectedCategoryGender === opt.key;
                return (
                  <Pressable
                    key={opt.key}
                    onPress={() => {
                      setSelectedCategoryGender(opt.key);
                      setFilterModalOpen(false);
                    }}
                    className={`px-4 py-3 rounded-xl mb-1.5 flex-row items-center justify-between ${
                      isSelected
                        ? 'bg-purple-500/20 border border-purple-500/40'
                        : 'bg-slate-950/60 border border-slate-800'
                    }`}
                  >
                    <Text
                      className={`text-sm font-semibold capitalize ${
                        isSelected ? 'text-purple-300' : 'text-slate-200'
                      }`}
                    >
                      {opt.label}
                    </Text>
                    {isSelected ? (
                      <Text className="text-purple-400 font-bold">✓</Text>
                    ) : null}
                  </Pressable>
                );
              })}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

/**
 * Helper to check if a team slug links to a registered club team detail page.
 */
export function isClubTeamSlug(slug?: string): boolean {
  return Boolean(slug && teamSlugsSet.has(slug));
}
