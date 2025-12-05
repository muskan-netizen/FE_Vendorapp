import 'react-native-gesture-handler';
import {AppRegistry, Platform} from 'react-native';
import App from './App';
import {name as appName} from './app.json';
console.disableYellowBox = true;
import messaging from '@react-native-firebase/messaging';
import {StartPrinting} from './src/Screens/PrinterConnection/PrinteFunc';
import actions from './src/redux/actions';
import { getBundleId } from 'react-native-device-info';
import { appIds } from './src/utils/constants/DynamicAppKeys';

if (__DEV__) {
  require("./ReactotronConfig");
}

// Register background handler
messaging().setBackgroundMessageHandler(async (remoteMessage) => {
  const {data, notification} = remoteMessage;
  if (
    notification.android.sound == 'notification'
  ) {
    let _data = JSON.parse(data.data);
    if (_data.vendors[0].vendor.auto_accept_order == 1 &&  Platform.OS == 'android' ) {
      StartPrinting(_data);
    } else {
      getBundleId() == appIds?.doortaq ? null : actions.isVendorNotification(true);
    }
  }
});
messaging().getInitialNotification(async (remoteMessage) => {
  const {data, notification} = remoteMessage;
  console.log(data,"data in quit modee")
  if (
    Platform.OS == 'android' &&
    notification.android.sound == 'notification'
  ) {
    let _data = JSON.parse(data.data);
    if (_data.vendors[0].vendor.auto_accept_order == 1) {
      StartPrinting(_data);
    } else {
      getBundleId() == appIds?.doortaq ? null : actions.isVendorNotification(true);
    }
  }
});
AppRegistry.registerComponent(appName, () => App);
