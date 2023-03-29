import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
// import { AppearanceProvider } from 'react-native-appearance';
import {
  ShortCode,
  Login,
  OtpVerification,
  WebLinks,
  ForgotPassword,
  AppIntro
} from '../Screens';

import { navigationRef } from './NavigationService';
import navigationStrings from './navigationStrings';
import TabRoutesVendor from './VendorApp/TabRoutesVendor';
const Stack = createStackNavigator();

export default function Routes() {

  return (
    // <AppearanceProvider>
      <NavigationContainer
        ref={navigationRef}>
        <Stack.Navigator>
          <Stack.Screen
            name={navigationStrings.SHORT_CODE}
            component={ShortCode}
            // component={LoginLayoutFour}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name={navigationStrings.LOGIN}
            component={Login}
            // component={LoginLayoutFour}
            options={{ headerShown: false }}
          />

          <Stack.Screen
            name={navigationStrings.TABROUTESVENDORNEW}
            component={TabRoutesVendor}
            options={{ headerShown: false, gestureEnabled: false }}
          />
          <Stack.Screen
            name={navigationStrings.APP_INTRO}
            component={AppIntro}
            options={{ headerShown: false, gestureEnabled: false }}
          />


          <Stack.Screen
            name={navigationStrings.OTP_VERIFICATION}
            component={OtpVerification}
            options={{ headerShown: false }}
          />

          <Stack.Screen
            name={navigationStrings.FORGOT_PASSWORD}
            component={ForgotPassword}
            options={{ headerShown: false }}
          />

          <Stack.Screen
            name={navigationStrings.WEBLINKS}
            component={WebLinks}
            options={{ headerShown: false }}
          />

        </Stack.Navigator>
      </NavigationContainer>
    // </AppearanceProvider>
  );
}
