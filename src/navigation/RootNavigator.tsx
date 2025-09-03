import { StyleSheet } from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'
import { screenNames } from './screenNames'
import AuthNavigator from './AuthNavigator'
import MainNavigator from './MainNavigator'
import { RootStackParamList } from './types'
import { useSelector } from 'react-redux'

const Stack = createStackNavigator<RootStackParamList>();
const RootNavigator = () => {
    const token = useSelector((state: any) => state.auth.token)
console.log("token:::::::::12", token)
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            {token ? (
                <Stack.Screen name={screenNames.MAIN_NAVIGATION} component={MainNavigator} />
            ) : (
                <Stack.Screen name={screenNames.AUTH_NAVIGATION} component={AuthNavigator} />
            )}
        </Stack.Navigator>
    )
}

export default RootNavigator

const styles = StyleSheet.create({})