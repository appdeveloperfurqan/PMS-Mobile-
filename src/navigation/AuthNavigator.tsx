import React from 'react';
import { StyleSheet } from 'react-native';
import { createStackNavigator, StackNavigationOptions } from '@react-navigation/stack';
import * as ui from '../screens';
import { screenNames } from './screenNames';
import MainNavigator from './MainNavigator';
import { RootStackParamList } from '../types/types'; // adjust path if needed

const Stack = createStackNavigator<RootStackParamList>();

const AuthNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false } as StackNavigationOptions}
    >
      {/* Example: add auth screens here */}
      <Stack.Screen name={screenNames.SIGN_IN} component={ui.SignIn} />
      <Stack.Screen name={screenNames.FORGOT_PASSWORD} component={ui.ForgotPassword} />
      {/* <Stack.Screen name={screenNames.CHANGE_PASSWORD} component={ui.ChangePassword} /> */}
      {/* <Stack.Screen name={screenNames.MAIN_NAVIGATION} component={MainNavigator} /> */}

    </Stack.Navigator>
  );
};

export default AuthNavigator;

const styles = StyleSheet.create({});
