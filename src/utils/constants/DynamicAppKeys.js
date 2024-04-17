import { Platform } from 'react-native';

const shortCodes = {
  puntoGo: '47f78e',
  ventusInternational: 'dd125d',
};

const appIds = {
  puntoGo: Platform.select({
    ios: 'com.app.puntoGo.vendor',
    android: 'com.app.puntoGo.vendor',
  }),
  ventusInternational: Platform.select({
    ios: 'com.ventusInternational.vendor',
    android: 'com.ventusInternational.vendor',
  }),
};

export { appIds, shortCodes };

