import { screenNames } from '@/navigation/screenNames';


export type RootStackParamList = {
  [screenNames.SPLASH]: undefined;
  [screenNames.ROOT_STACK]: undefined;
  [screenNames.ROOT_NAVIGATION]: undefined;
  [screenNames.AUTH_NAVIGATION]: undefined;
  [screenNames.MAIN_NAVIGATION]: undefined;
  [screenNames.Tab_NAVIGATION]: undefined;
  [screenNames.DRAWER_NAVIGATION]: undefined;
  [screenNames.SIGN_IN]: undefined;
  [screenNames.FORGOT_PASSWORD]: undefined;
  [screenNames.CHNAGE_PASSWORD]: undefined;

  // Tab Screens
  [screenNames.HOME]: undefined;
  [screenNames.CHAT]: {
    id: string;
    name: string;
    conversationType: string;
    item: any;
    chatItemId: string;
  };
  [screenNames.PROJECTS]: undefined;
  
  // Drawer Screens
  [screenNames.ANALYTICS]: undefined;
  [screenNames.CONTRACTS]: undefined;
  [screenNames.SETTINGS]: undefined;
  [screenNames.TEAM]: undefined;
  [screenNames.TASKS]: undefined;
  [screenNames.REPORTS]: undefined;
  [screenNames.LEAVE_MANAGMENT]: undefined;

  // Main Screens
  [screenNames.EDIT_PROFILE]: undefined;
  [screenNames.RESET_PASSWORD]: undefined;
  [screenNames.PROJECT_DETAILS]: undefined;
  [screenNames.HELP_CENTER]: undefined;
  [screenNames.NOTIFICATION]: undefined;
  [screenNames.CHATSCREEN]: undefined;
  [screenNames.ADD_PROJECT]: undefined;
  [screenNames.ADD_MEMBER]: undefined;
  [screenNames.TASK_MANAGEMENT]: undefined;
  [screenNames.TASK_DETAIL]: { id: string; title: string };
  [screenNames.ADD_TASK]: undefined;
  [screenNames.ADD_TEAM_MEMBER]: undefined;
  [screenNames.REPORT_DETAIL]: { id: string; title: string };
  [screenNames.ADD_REPORT]: undefined;
  [screenNames.PRIVACY_POLICY]: undefined;
  [screenNames.TERMS_SCREEN]: undefined;
  [screenNames.NOTIFICATION_SETTINGS]: undefined;
  [screenNames.HELP_SUPPORT]: undefined;
  [screenNames.CHANGE_PASSWORD]: undefined;
  [screenNames.VIEW_TEAM_MEMBER]: undefined;
  [screenNames.EDIT_TEAM_MEMBER]: undefined;
  [screenNames.EDIT_PROJECT]: undefined;

};
