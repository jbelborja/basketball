import type { ExpoConfig, ConfigContext } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'CB Colmenar Viejo',
  slug: 'basketball',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/images/teams/cbcolmenar.png',
  userInterfaceStyle: 'dark',
  newArchEnabled: true,
  web: {
    bundler: 'metro',
    output: 'single',
    favicon: './assets/images/teams/cbcolmenar.png',
  },
  experiments: {
    baseUrl: '/basketball',
  },
  plugins: [
    [
      '@jbelborja/expo-kit/plugin',
      {
        fixKotlin: false,
        patchPodfile: false,
        firebaseNativePods: false,
      },
    ],
  ],
});
