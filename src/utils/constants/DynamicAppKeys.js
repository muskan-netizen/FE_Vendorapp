import {Platform} from 'react-native';

const shortCodes = {
  puntoGo: '47f78e',
  goloba: '40e2c2',
  ventusInternational: 'dd125d',
  vonzuu: 'afdb79',
  ezGas: 'a5c0ac',
  palmasdelivers: '0d8c83',
  mohammed:'696993',
  bard:'0e9147',
  zoomi:'2d98b5'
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
  ezGas: Platform.select({
    ios: 'com.ezGas.vendorapp',
    android: 'com.ezGas.vendor',
  }),
  palmasdelivers: Platform.select({
    ios: 'com.palmasdelivers.vendor',
    android: 'com.palmasdelivers.vendor',
  }),
  mohammed: Platform.select({
    ios: 'com.mohammed.vendor',
    android: 'com.mohammed.vendor',
  }),
  bard: Platform.select({
    ios: 'com.bard.royoVendor',
    android: 'com.bard.royoVendor',
  }),
  zoomi: Platform.select({
    ios: 'com.royovendor.zoomi',
    android: 'com.royovendor.zoomi',
  }),
};

export {appIds, shortCodes};
