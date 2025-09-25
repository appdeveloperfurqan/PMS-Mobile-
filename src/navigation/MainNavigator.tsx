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
      {/* <Stack.Screen name={screenNames.Tab_NAVIGATION} component={TabNavigator} /> */}

      <Stack.Screen name={screenNames.CHATSCREEN} component={ui.ChatScreen} />
      <Stack.Screen name={screenNames.PROJECT_DETAILS} component={ui.ProjectDetails} />
      <Stack.Screen name={screenNames.ADD_PROJECT} component={ui.AddProject} />
      <Stack.Screen name={screenNames.ADD_MEMBER} component={ui.AddMember} />
      <Stack.Screen name={screenNames.TASK_MANAGEMENT} component={ui.TaskManagment} />
      <Stack.Screen name={screenNames.TASK_DETAIL} component={ui.TaskDetail} />
      <Stack.Screen name={screenNames.ADD_TASK} component={ui.AddTask} />
      <Stack.Screen name={screenNames.ADD_TEAM_MEMBER} component={ui.AddTeamMember} />
      <Stack.Screen name={screenNames.REPORT_DETAIL} component={ui.ReportDetail} />
      <Stack.Screen name={screenNames.ADD_REPORT} component={ui.AddReport} />
      <Stack.Screen name={screenNames.LEAVE_MANAGMENT} component={ui.LeaveManagment} />
      <Stack.Screen name={screenNames.NOTIFICATION_SETTINGS} component={ui.NotificationSettings} />
      <Stack.Screen name={screenNames.HELP_SUPPORT} component={ui.HelpSupport} />
      <Stack.Screen name={screenNames.TERMS_SCREEN} component={ui.TermsScreen} />
      <Stack.Screen name={screenNames.PRIVACY_POLICY} component={ui.PrivacyPolicy} />
      <Stack.Screen name={screenNames.EDIT_PROFILE} component={ui.EditProfile} />
      <Stack.Screen name={screenNames.CHNAGE_PASSWORD} component={ui.ChangePassword} />
      <Stack.Screen name={screenNames.VIEW_TEAM_MEMBER} component={ui.ViewTeamMember} />
      <Stack.Screen name={screenNames.EDIT_TEAM_MEMBER} component={ui.EditTeamMember} />
      <Stack.Screen name={screenNames.EDIT_PROJECT} component={ui.EditProject} />
      <Stack.Screen name={screenNames.ADD_PROJECT_CHAT} component={ui.AddProjectChat} />
      <Stack.Screen name={screenNames.CHAT_DETAILS} component={ui.ChatDetails} />
      <Stack.Screen name={screenNames.PDF_VIEWER} component={ui.PdfViewer} />
    </Stack.Navigator>
  )
}

export default MainNavigator
