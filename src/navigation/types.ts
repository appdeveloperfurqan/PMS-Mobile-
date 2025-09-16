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
  // [screenNames.HELP_CENTER]: undefined;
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
  // [screenNames.CHANGE_PASSWORD]: undefined;
  [screenNames.VIEW_TEAM_MEMBER]: undefined;
  [screenNames.EDIT_TEAM_MEMBER]: undefined;
  [screenNames.EDIT_PROJECT]: undefined;
  [screenNames.ADD_PROJECT_CHAT]: undefined;
  [screenNames.CHAT_DETAILS]: undefined;

};
export interface ChatMessage {
  _id: string;
  chatId: string;
  sender: string;
  senderName: string;
  senderRole: string;
  senderAvatar?: string;
  contentTitle?: string;
  fileSize?: string;
  content?: string;
  contentDescription?: string;
  contentDescriptionType?: string;
  contentType?: string;
  internalMessageType?: string;
  messageType?: string;
  replyTo?: {
    messageId: string;
    content: string;
    senderName: string;
  };
  attachments?: Array<{
    name: string;
    url: string;
    size: number;
    type: string;
  }>;
  poll?: {
    question: string;
    options: Array<{
      text: string;
      votes: string[];
    }>;
    allowMultipleAnswers: boolean;
    endDate?: Date;
  };
  isEdited?: boolean;
  editedAt?: Date;
  isDeleted?: boolean;
  deletedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
export interface TypingStatus {
  userId: string;
  username: string;
  chatId: string;
  isTyping: boolean;
}

export interface UserStatus {
  userId: string;
  username: string;
  chatId: string;
  isOnline?: boolean;
  lastSeen?: Date;
}

export interface CreateChatData {
  project?: string;
  chatType?: "inhouse" | "client" | "custom";
  name: string;
  description: string;
  members: Array<{
    userId: string;
    isAdmin?: boolean;
    isOwner?: boolean;
    isSpeaker?: boolean;
  }>;
  isGroupChat?: boolean;
}