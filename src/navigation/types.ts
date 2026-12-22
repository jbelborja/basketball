import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Home: undefined;
  Games:
    | {
        teamSlug?: string;
        teamName?: string;
        leagueTitle?: string;
        category?: string;
        gender?: string;
      }
    | undefined;
  GameDetail: { slug: string };
  Classification: undefined;
  Teams: undefined;
  TeamDetail: { slug: string };
  Venues: undefined;
  VenueDetail: { slug: string };
};

export type AppNavigationProp = NativeStackNavigationProp<RootStackParamList>;
