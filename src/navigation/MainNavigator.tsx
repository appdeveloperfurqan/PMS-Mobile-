import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'
import * as ui from '../screens'
import { screenNames } from './screenNames'
import TabNavigator from './TabNavigator'
import { RootStackParamList } from './types'
import DrawerNavigator from './DrawerNavigator'

const Stack = createStackNavigator<RootStackParamList>();

const MainNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={screenNames.DRAWER_NAVIGATION} component={DrawerNavigator} />

      <Stack.Screen name={screenNames.CHATSCREEN} component={ui.ChatScreen} />
      <Stack.Screen name={screenNames.PROJECT_DETAILS} component={ui.ProjectDetails} />
      <Stack.Screen name={screenNames.ADD_PROJECT} component={ui.AddProject} />
      <Stack.Screen name={screenNames.ADD_MEMBER} component={ui.AddMember} />
      <Stack.Screen name={screenNames.TASK_MANAGEMENT} component={ui.TaskManagment} />
      <Stack.Screen name={screenNames.TASK_DETAIL} component={ui.TaskDetail} />
      <Stack.Screen name={screenNames.ADD_TASK} component={ui.AddTask} />
      <Stack.Screen name={screenNames.ADD_TEAM_MEMBER} component={ui.AddTeamMember} />
      <Stack.Screen name={screenNames.REPORT_DETAIL} component={ui.ReportDetail} />

    </Stack.Navigator>
  )
}

export default MainNavigator
