import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { screenNames } from './screenNames';
import * as ui from '../screens';
import { getIconTabBarIcon } from '@/utilities/helperFunctions';
import { colors, hp, shadows, wp } from '@/theme';
import { fonts } from '@/assets/fonts';

type TabNavigatorParamList = {
  [screenNames.HOME]: undefined;
  [screenNames.CHAT]: {
    id: string;
    name: string;
    conversationType: string;
    item: any;
    chatItemId: string;
  };
  [screenNames.PROJECTS]: undefined;
  [screenNames.TASKS]: undefined;
  [screenNames.REPORTS]: undefined;
};

const Tab = createBottomTabNavigator<TabNavigatorParamList>();

const TabNavigator: React.FC = () => (
  <View style={{ flex: 1, backgroundColor: 'transparent' }}>
    <Tab.Navigator
      initialRouteName={screenNames.HOME}
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: styles.tabBarStyle,
        tabBarShowLabel: false,
        tabBarIcon: ({ focused, size }) =>
          getIconTabBarIcon(route.name, focused, size = wp(8)),
        lazy: true,
        unmountOnBlur: true, 
        tabBarHideOnKeyboard: true,
      })}
    >
      <Tab.Screen name={screenNames.HOME} component={ui.Home} />
      <Tab.Screen name={screenNames.CHAT} component={ui.Chat} />
      <Tab.Screen name={screenNames.PROJECTS} component={ui.Projects} />
      <Tab.Screen name={screenNames.TASKS} component={ui.Tasks} />
      <Tab.Screen name={screenNames.REPORTS} component={ui.Reports} />
    </Tab.Navigator>
  </View>
);

const styles = StyleSheet.create({
  tabBarStyle: {
    backgroundColor: colors.white,
    justifyContent: 'center',
    height: hp(11),
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderWidth: 1,
    borderBottomWidth: 0,
    borderColor: '#EBEEF2',
    overflow: 'hidden', 
    paddingTop: hp(2),
    
  },
});

export default TabNavigator;
