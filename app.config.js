require('dotenv').config();

const {
  APP_NAME = 'uty',
  APP_SLUG = 'uty',
  APP_VERSION = '1.0.0',
  APP_SCHEME = 'uty',
  EXPO_OWNER = 'gbhsarl',
  EXPO_PUBLIC_ANDROID_ADAPTIVE_BG = '#E6F4FE',
  EXPO_PUBLIC_SPLASH_BG = '#ffffff',
  EXPO_PUBLIC_SPLASH_BG_DARK = '#000000',
  EXPO_PUBLIC_EAS_PROJECT_ID = 'a052943f-e7e2-4926-b3ec-54c1a439655d',
} = process.env;

/**
 * Dynamic Expo config to allow environment-specific overrides.
 * @param {{ config: import('@expo/config-types').ExpoConfig }} param0
 */
module.exports = ({ config }) => ({
  ...config,
  expo: {
    ...config.expo,
    name: APP_NAME,
    slug: APP_SLUG,
    version: APP_VERSION,
    orientation: 'portrait',
    icon: './assets/images/icon.png',
    scheme: APP_SCHEME,
    userInterfaceStyle: 'automatic',
    newArchEnabled: true,
    ios: {
      supportsTablet: true,
    },
    android: {
      adaptiveIcon: {
        backgroundColor: EXPO_PUBLIC_ANDROID_ADAPTIVE_BG,
        foregroundImage: './assets/images/android-icon-foreground.png',
        backgroundImage: './assets/images/android-icon-background.png',
        monochromeImage: './assets/images/android-icon-monochrome.png',
      },
      edgeToEdgeEnabled: true,
      predictiveBackGestureEnabled: false,
    },
    web: {
      output: 'static',
      favicon: './assets/images/favicon.png',
    },
    plugins: [
      'expo-router',
      [
        'expo-splash-screen',
        {
          image: './assets/images/splash-icon.png',
          imageWidth: 200,
          resizeMode: 'contain',
          backgroundColor: EXPO_PUBLIC_SPLASH_BG,
          dark: {
            backgroundColor: EXPO_PUBLIC_SPLASH_BG_DARK,
          },
        },
      ],
    ],
    experiments: {
      typedRoutes: true,
      reactCompiler: true,
    },
    extra: {
      router: {},
      eas: {
        projectId: EXPO_PUBLIC_EAS_PROJECT_ID,
      },
    },
    owner: EXPO_OWNER,
  },
});

