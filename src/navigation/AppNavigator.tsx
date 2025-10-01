import React from "react"
import { createStackNavigator } from "@react-navigation/stack"
import * as ui from "@/screens"
import { screenNames } from "./screenNames"
import RootNavigator from "./RootNavigator"
import { RootStackParamList } from "../types/types"

const Stack = createStackNavigator<RootStackParamList>()

const AppNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName={screenNames.SPLASH}
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name={screenNames.SPLASH} component={ui.Splash} />
      <Stack.Screen name={screenNames.ROOT_NAVIGATION} component={RootNavigator} />
    </Stack.Navigator>
  )
}

export default AppNavigator
