export const screenNames = {
  SPLASH: 'splash',
  ROOT_STACK: 'root_stack',
  ROOT_NAVIGATION: 'root_navigation',
  AUTH_NAVIGATION: 'auth_navigation',
  MAIN_NAVIGATION: 'main_navigation',
  Tab_NAVIGATION: 'tab_navigation',
  SIGN_IN: 'sign_in',
  FORGOT_PASSWORD: 'forgot_password',
  CHANGE_PASSWORD: 'change_password',

  // Tab
  HOME: 'home',
  CHAT: 'chat',
  PROJECTS: 'projects',
  TASKS: 'tasks',
  REPORTS: 'reports',
  PROFILE: 'profile',


  // Main
  EDIT_PROFILE: 'edit_profile',
  RESET_PASSWORD: 'reset_password',
  PRODUCT_DETAILSPAGE: 'product_detailspage',
  HELP_CENTER: 'help_center',
  NOTIFICATION: 'notification',
  CHATSCREEN: 'chatscreen',
} as const;


export type ScreenName = typeof screenNames[keyof typeof screenNames];
