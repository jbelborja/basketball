import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { FilterProvider } from './context/FilterContext';
import type { RootStackParamList } from './navigation/types';
import { HomeScreen } from './screens/HomeScreen';
import { GamesScreen } from './screens/GamesScreen';
import { GameDetailScreen } from './screens/GameDetailScreen';
import { ClassificationScreen } from './screens/ClassificationScreen';
import { TeamsScreen } from './screens/TeamsScreen';
import { TeamDetailScreen } from './screens/TeamDetailScreen';
import { VenuesScreen } from './screens/VenuesScreen';
import { VenueDetailScreen } from './screens/VenueDetailScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const linking = {
  prefixes: ['basketball://', 'https://jbelborja.github.io/basketball'],
  config: {
    screens: {
      Home: '',
      Games: 'games',
      GameDetail: 'games/:slug',
      Classification: 'classification',
      Teams: 'teams',
      TeamDetail: 'teams/:slug',
      Venues: 'venues',
      VenueDetail: 'venues/:slug',
    },
  },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <FilterProvider>
        <NavigationContainer linking={linking}>
          <StatusBar style="light" />
          <Stack.Navigator
            initialRouteName="Home"
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: '#0f172a' },
            }}
          >
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Games" component={GamesScreen} />
            <Stack.Screen name="GameDetail" component={GameDetailScreen} />
            <Stack.Screen name="Classification" component={ClassificationScreen} />
            <Stack.Screen name="Teams" component={TeamsScreen} />
            <Stack.Screen name="TeamDetail" component={TeamDetailScreen} />
            <Stack.Screen name="Venues" component={VenuesScreen} />
            <Stack.Screen name="VenueDetail" component={VenueDetailScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </FilterProvider>
    </SafeAreaProvider>
  );
}
