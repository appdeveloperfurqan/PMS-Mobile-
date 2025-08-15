import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'
import * as ui from '../screens'
import { screenNames } from './screenNames'
import TabNavigator from './TabNavigator'

const Stack = createStackNavigator()

const MainNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={screenNames.Tab_NAVIGATION} component={TabNavigator} />
  
    </Stack.Navigator>
  )
}

export default MainNavigator
