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
  LEAVE_MANAGMENT: 'leaveManagment',

  // Main
  EDIT_PROFILE: 'profile',
  RESET_PASSWORD: 'reset_password',
  NOTIFICATION: 'notification',
  CHATSCREEN: 'chatscreen',
  PROJECT_DETAILS: 'projectDetails',
  ADD_PROJECT: 'addProject',
  ADD_MEMBER: 'addMember',
  TASK_DETAIL: 'taskDetail',
  ADD_TASK: 'addTask',
  ADD_TEAM_MEMBER: 'addTeamMember',
  REPORT_DETAIL: 'reportDetail',
  ADD_REPORT: 'addReport',
  CHNAGE_PASSWORD: 'changePassword',
  NOTIFICATION_SETTINGS: 'notificationSettings',
  TERMS_SCREEN: 'termsScreen',
  PRIVACY_POLICY: 'privacyPolicy',
  HELP_SUPPORT: 'helpSupport',
  VIEW_TEAM_MEMBER: 'viewteamMember',
  EDIT_TEAM_MEMBER: 'editteamMember',
  EDIT_PROJECT: 'editProject',
  ADD_PROJECT_CHAT: 'addProjectChat',
  CHAT_DETAILS: 'chatDetails',
  PDF_VIEWER: 'pdfViewer'
  
} as const;


export type ScreenName = typeof screenNames[keyof typeof screenNames];
