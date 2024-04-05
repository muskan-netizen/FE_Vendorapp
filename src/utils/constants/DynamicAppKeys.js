import { Platform } from 'react-native';

const shortCodes = {
  puntoGo: '47f78e',
};

const appIds = {
  puntoGo: Platform.select({
    ios: 'com.app.puntoGo.vendor',
    android: 'com.app.puntoGo.vendor',
  }),
};

export { appIds, shortCodes };

