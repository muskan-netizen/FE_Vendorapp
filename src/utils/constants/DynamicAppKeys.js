import {Platform} from 'react-native';
import {getBundleId} from 'react-native-device-info';

const shortCodes = {
  gomeat: '98f085',
  vegHub: '3046ca',
  bluebolt: 'e5a64c',
  carlitoo: '879df2',
  qseek: 'a1ffe8',
  qdelo: '0fcc84',
  servern: '1ba1e9',
  washvalley: 'd5403a',
  pik:'970884',
  incubit:'9bc5da',
  tkaff:'abae0e',
  rally:'b860de',
  laundryLink:'7ea59f',
  biteTrucks:'7dde39',
  montra:'a5d3c3',
  myMeddy:'dda7d5',
  ethiopharma:'4dbfe1',
  metroEats:'c9b30e',
  amba:'8095d6',
  doortaq:'350439',
  voltaic: 'd8473d',
  easyDrinks: '96eb54',
  sabroson:'af268c',
  mamara:'13ac2c',
  iCrafty:'6076d6',
  globalB2B:'da43de',
  pdMarketplace:'85fbdb',
  setInFashion:'898726',
  taste5000:'766cf8',
  look:'c2074f',
  afroikan:'08ada1',
  zahub:'6663f7',
  wassi:'c7afc2',
  metropolis:'62b45a',
  emart:'6ca3a4',
  farmerFox:'98db0e',
  domisQuick:'2276a7',
  kaizing: '470ffc',
  hattaFoodHub: 'be22d8',
  numan: '08252d',
  iter: '465761',
  alhazi: 'b4e008',
  crazyHorse: '27dd96',
  redFox:'2b02a9'
};

const appIds = {
  gomeat: Platform.select({
    ios: 'com.app.gomeat.vendor',
    android: 'com.app.gomeat.vendor',
  }),
  vegHub: Platform.select({
    ios: 'com.app.vegHub.vendor',
    android: 'com.app.vegHub.vendor',
  }),
  bluebolt: Platform.select({
    ios: 'com.app.bluebolt.vendor',
    android: 'com.app.bluebolt.vendor',
  }),
  carlitoo: Platform.select({
    ios: 'com.app.carlitoo.vendor',
    android: 'com.app.carlitoo.vendor',
  }),
  qseek: Platform.select({
    ios: 'com.app.qseek.vendor',
    android: 'com.app.qseek.vendor',
  }),
  qdelo: Platform.select({
    ios: 'com.qdelo.vendor',
    android: 'com.qdelo.vendor',
  }),
  servern: Platform.select({
    ios: 'com.app.servern.vendor',
    android: 'com.app.servern.vendor',
  }),
  washvalley: Platform.select({
    ios: 'com.app.washvalley.vendor',
    android: 'com.app.washvalley.vendor',
  }),
  pik: Platform.select({
    ios: 'com.app.pik.vendor',
    android: 'com.app.pik.vendor',
  }),
  incubit: Platform.select({
    ios: 'com.app.incubit.vendor',
    android: 'com.app.incubit.vendor',
  }),
  tkaff: Platform.select({
    ios: 'com.tkaff.vendor',
    android: 'com.tkaff.vendor',
  }),
  rally: Platform.select({
    ios: 'com.rally.royovendor',
    android: 'com.rally.royovendor',
  }),
  laundryLink: Platform.select({
    ios: 'com.laundryLink.royovendor',
    android: 'com.laundryLink.royovendor',
  }),
  biteTrucks: Platform.select({
    ios: 'com.biteTrucks.royovendor',
    android: 'com.biteTrucks.royovendor',
  }),
  montra: Platform.select({
    ios: 'com.montra.royovendor',
    android: 'com.montra.royovendor',
  }),
  myMeddy: Platform.select({
    ios: 'com.mymeddy.royovendor',
    android: 'com.mymeddy.royovendor',
  }),
  ethiopharma: Platform.select({
    ios: 'com.app.ethiopharma.vendor',
    android: 'com.app.eihiopharama.vendor',
  }),
  metroEats: Platform.select({
    ios: 'com.metroEats.vendor',
    android: 'com.metroEats.vendor',
  }),
  amba: Platform.select({
    ios: 'com.amba.vendor',
    android: 'com.amba.vendor',
  }),
  doortaq: Platform.select({
    ios: 'com.doortaq.vendor',
    android: 'com.doortaq.vendor',
  }),
  voltaic: Platform.select({
    ios: 'com.voltaic.vendor',
    android: 'com.voltaic.vendor',
  }),
  easyDrinks: Platform.select({
    ios: 'com.easyDrinks.vendor',
    android: 'com.easyDrinks.vendor',
  }),
  sabroson: Platform.select({
    ios: 'com.sabroson.vendor',
    android: 'com.sabroson.vendor',
  }),
  mamara: Platform.select({
    ios: 'com.mamara.vendor',
    android: 'com.mamara.vendor',
  }),
  iCrafty: Platform.select({
    ios: 'com.ICrafty.royoVendor',
    android: 'com.ICrafty.royoVendor',
  }),
  globalB2B: Platform.select({
    ios: 'com.globalB2B.vendor',
    android: 'com.globalB2B.vendor',
  }),
  pdMarketplace: Platform.select({
    ios: 'com.pdMarketplace.vendor',
    android: 'com.pdMarketplace.vendor',
  }),
  setInFashion: Platform.select({
    ios: 'com.setInFashion.royovendor',
    android: 'com.setInFashion.royovendor',
  }),
  taste5000: Platform.select({
    ios: 'com.taste5000.royovendor',
    android: 'com.taste5000.royovendor',
  }),
  look: Platform.select({
    ios: 'com.look.royovendor',
    android: 'com.look.royovendor',
  }),
  afroikan: Platform.select({
    ios: 'com.afroikan.royovendor',
    android: 'com.afroikan.royovendor',
  }),
  zahub: Platform.select({
    ios: 'com.zahub.royovendor',
    android: 'com.zahub.royovendor',
  }),
  wassi: Platform.select({
    ios: 'com.wassi.royovendor',
    android: 'com.wassi.royovendor',
  }),
  metropolis: Platform.select({
    ios: 'com.metropolis.royovendor',
    android: 'com.metropolis.royovendor',
  }),
  emart: Platform.select({
    ios: 'com.emart.royovendor',
    android: 'com.emart.royovendor',
  }),
  farmerFox: Platform.select({
    ios: 'com.farmerFox.royovendor',
    android: 'com.farmerFox.royovendor',
  }),
  domisQuick: Platform.select({
    ios: 'com.domisQuick.vendor',
    android: 'com.domisQuick.vendor',
  }),
  kaizing: Platform.select({
    ios: 'com.kaizing.royovendor',
    android: 'com.kaizing.royovendor',
  }),
  hattaFoodHub: Platform.select({
    ios: 'com.hattaFoodHub.vendor',
    android: 'com.hattaFoodHub.vendor',
  }),
  numan: Platform.select({
    ios: 'com.numan.royovendor',
    android: 'com.numan.royovendor',
  }),
  iter: Platform.select({
    ios: 'com.iter.royovendor',
    android: 'com.iter.royovendor',
  }),
  alhazi: Platform.select({
    ios: 'com.alhazi.royovendor',
    android: 'com.alhazi.royovendor',
  }),
  crazyHorse: Platform.select({
    ios: 'com.crazyHorse.vendor',
    android: 'com.crazyHorse.vendor',
  }),
  redFox: Platform.select({
    ios: 'com.redFox.vendor',
    android: 'com.redFox.vendor',
  }),
};

// const socialKeys = {
//   TWITTER_COMSUMER_KEY: 'R66DHARfuoYAPowApUxNxwbPi',
//   TWITTER_CONSUMER_SECRET: 'itcicJ7fUV3b73B8V05GEDBo4tzxGox2Si2q0BCk5pue327k15',
// };

export {appIds, shortCodes};
