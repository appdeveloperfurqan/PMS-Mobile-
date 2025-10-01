import React, { useEffect } from "react";
import { StyleSheet, LogBox } from "react-native";
import { createStackNavigator } from "@react-navigation/stack";
import { useSelector } from "react-redux";

import { screenNames } from "./screenNames";
import AuthNavigator from "./AuthNavigator";
import MainNavigator from "./MainNavigator";
import { RootStackParamList } from "../types/types";

const Stack = createStackNavigator<RootStackParamList>();
LogBox.ignoreLogs([
  "ViewPropTypes will be removed from React Native",
  "VirtualizedLists should never be nested inside plain ScrollViews",
  `Each child in a list should have a unique "key" prop.`
]);

const RootNavigator = () => {
  const token = useSelector((state: any) => state.auth.token);
  useEffect(() => {
    const originalConsoleError = console.error;
    console.error = (...args) => {
      if (
        typeof args[0] === "string" &&
        args[0].includes("Encountered two children with the same key")
      ) {
        return; 
      }
      originalConsoleError(...args);
    };
    return () => {
      console.error = originalConsoleError;
    };
  }, []);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {token ? (
        <Stack.Screen
          name={screenNames.MAIN_NAVIGATION}
          component={MainNavigator}
        />
      ) : (
        <Stack.Screen
          name={screenNames.AUTH_NAVIGATION}
          component={AuthNavigator}
        />
      )}
    </Stack.Navigator>
  );
};

export default RootNavigator;

const styles = StyleSheet.create({});
