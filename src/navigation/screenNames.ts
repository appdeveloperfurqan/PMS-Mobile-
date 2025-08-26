export const screenNames = {
  SPLASH: 'splash',
  ROOT_STACK: 'root_stack',
  ROOT_NAVIGATION: 'root_navigation',
  AUTH_NAVIGATION: 'auth_navigation',
  MAIN_NAVIGATION: 'main_navigation',
  DRAWER_NAVIGATION: 'drawer_navigation',
  Tab_NAVIGATION: 'tab_navigation',
  SIGN_IN: 'sign_in',
  FORGOT_PASSWORD: 'forgot_password',
  CHANGE_PASSWORD: 'change_password',

  // Tab
  HOME: 'home',
  CHAT: 'chat',
  PROJECTS: 'projects',
  PROFILE: 'profile',


  // Drawer
  ANALYTICS: 'analytics',
  CONTRACTS: 'contracts',
  SETTINGS: 'settings',
  REPORTS: 'reports',
  TASKS: 'tasks',
  TEAM: 'team',
  TASK_MANAGEMENT: 'taskManagment',

  // Main
  EDIT_PROFILE: 'edit_profile',
  RESET_PASSWORD: 'reset_password',
  HELP_CENTER: 'help_center',
  NOTIFICATION: 'notification',
  CHATSCREEN: 'chatscreen',
  PROJECT_DETAILS: 'projectDetails',
  ADD_PROJECT: 'addProject',
  ADD_MEMBER: 'addMember',
  TASK_DETAIL: 'taskDetail',
  ADD_TASK: 'addTask',
  ADD_TEAM_MEMBER: 'addTeamMember',
  REPORT_DETAIL: 'reportDetail',
} as const;


export type ScreenName = typeof screenNames[keyof typeof screenNames];
