import { Platform } from 'react-native';

const shortCodes = {
  puntoGo: '47f78e',
  goloba:'40e2c2'
};

const appIds = {
  puntoGo: Platform.select({
    ios: 'com.app.puntoGo.vendor',
    android: 'com.app.puntoGo.vendor',
  }),
  goloba: Platform.select({
    ios: 'com.goloba.vendor',
    android: 'com.goloba.vendor',
  }),
};

export { appIds, shortCodes };

