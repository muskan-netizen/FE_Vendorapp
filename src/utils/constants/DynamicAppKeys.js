import { Platform } from 'react-native';

const shortCodes = {
  puntoGo: '47f78e',
  goloba:'40e2c2',
  ventusInternational:'dd125d',
  vonzuu:'afdb79'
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
  ventusInternational: Platform.select({
    ios: 'com.ventusInternational.vendor',
    android: 'com.ventusInternational.vendor',
  }),
  vonzuu: Platform.select({
    ios: 'com.vonzuu.vendor',
    android: 'com.vonzuu.vendor',
  }),
  
};

export { appIds, shortCodes };

