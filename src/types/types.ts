import { screenNames } from '@/navigation/screenNames';


export type RootStackParamList = {
  [screenNames.SPLASH]: undefined;
  [screenNames.ROOT_STACK]: undefined;
  [screenNames.ROOT_NAVIGATION]: undefined;
  [screenNames.AUTH_NAVIGATION]: undefined;
  [screenNames.MAIN_NAVIGATION]: undefined;
  [screenNames.Tab_NAVIGATION]: TabNavigatorParamList;
  [screenNames.DRAWER_NAVIGATION]: any;
  [screenNames.SIGN_IN]: undefined;
  [screenNames.FORGOT_PASSWORD]: undefined;
  [screenNames.CHNAGE_PASSWORD]: undefined;

  // Tab Screens
  [screenNames.HOME]: undefined;
  [screenNames.CHAT]: {
    id?: string;
    name?: string;
    conversationType?: string;
    item?: any;
    chatItemId?: string;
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
  [screenNames.ADD_MEMBER]: { chatMember?: boolean, chatId?: string, createChat?: boolean, chatType?: boolean };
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
  [screenNames.EDIT_TEAM_MEMBER]: { item?: any; };
  [screenNames.EDIT_PROJECT]: undefined;
  [screenNames.ADD_PROJECT_CHAT]: undefined;
  [screenNames.CHAT_DETAILS]: undefined;
  [screenNames.PDF_VIEWER]: undefined;
};
export interface Images {
  AppLogo: number;
  home: number;
  homeFilled: number;
  profilePlaceholder: number;
  samplePdf: number;
  zipFileImage: number;
  typingGif: number;
}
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

export interface CreateChatResponse {
  success: boolean;
  message: string;
  error?: {
    data: {
      message: string;
    };
  };
}

export interface CreateChatData {
  project?: DropDownItem | string | null;
  chatType?: DropDownItem | string | null;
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

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

export type Member = {
  id: number;
  name: string;
  role: string;
  time: string;
  skills: string[];
  avatar?: string;
}
export interface DropDownItem {
  id?: string | number
  _id?: string | number
  name?: string
  title?: string
  value?: string
}

export interface DropDownTitleItem {
  id: string | number;
  _id?: string | number;
  title: string;
}

export interface PriorityOption {
  label: string
  value: "low" | "medium" | "high" | "urgent" | "critical"
}


export interface TaskFormValues {
  _id?: string
  title: string
  description: string
  project: DropDownItem | null
  assignee: DropDownItem | null
  priority: DropDownItem | null
  estimatedHours: string
  dueDate: string
  subtasks: { title: string }[];
}

export interface CreateTaskPayload {
  title: string;
  description: string;
  projectId: string;
  assignee: string;
  priority: "low" | "medium" | "high" | "urgent" | "critical";
  dueDate: string;
  subtasks: any[];

}

export interface User {
  _id: string;
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

export interface ProjectRef {
  _id: string;
  id: string;
  name: string;
}

export interface Task {
  _id: string;
  id: string;
  title: string;
  description: string;
  status: string;
  priority: "low" | "medium" | "high" | "urgent" | "critical";

  assignee?: User;
  projectId: ProjectRef;
  projectName: string;

  dueDate: string;
  tags: string[];
  timeTracked: number;
  estimatedTime: number;
  progress: number;
  category: string;

  dependencies: string[];
  attachments: string[];

  isArchived: boolean;
  isRecurring: boolean;

  createdBy: User;
}

export interface TaskManagmentCardProps {
  project: Task;
  onPress?: (project: Task) => void;
}

export interface AllTasksResponse {
  success: boolean;
  message: string;
  data: Task[];
  pagination: Pagination;
}

export interface SubtaskInput {
  name?: string; // optional because some subtasks may already have title only
  [key: string]: unknown;
}

export interface SubtaskOutput {
  title: string;
  [key: string]: unknown;
}

export type Subtask = {
  _id?: string;
  title: string;
};

export interface Activity {
  type: string;
  description: string;
  taskId?: string;
  taskTitle?: string;
  timeSpent: number;
  notes?: string;
}

export type FilterField = {
  key: string;
  label: string;
  data: any[];
  height?: number;
}

export type FilterSheetProps = {
  data: FilterField[];
  initialValues?: Record<string, string>;
  label?: string;
  onApply?: (filters: Record<string, string>) => void;
  onReset?: () => void;
  isTask?: boolean;
  isReport?: boolean;
}

export interface DailyReport {
  _id: string
  title: string;
  description: string;
  type: string;
  status: string;
  projectId: string;
  projectName: string;
  taskIds: string[];
  reportDate: Date | string;
  totalHours: number;
  userName: string;
  activities: Activity[];
  blockers?: string;
  achievements: string[];
  nextDayPlan?: string;
  tags?: string[];
}

export interface ReportResponse {
  success: boolean;
  message: string;
  data: DailyReport[];
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export interface FormReportValues {
  activityType: {
    _id: string
    name: string
    value: string
    label?: string
  } | null

  relatedTask?: {
    _id: string
    name: string
  } | null
  timeSpent: string
  description: string
  notes?: string
  project?: {
    _id: string
    name: string
  } | null
}

export interface addReportValues {
  userId: string;
  title: string;
  type: any;
  project: any;
  reportDate: Date | string;
  description: string;
  blockers: string;
  achievements: { name: string }[];
  nextDayPlan: string;
  tags: { name: string }[];
}

export interface ReportActivity {
  type: string | null
  description: string
  taskId: string | null
  taskTitle: string | null
  timeSpent: number
  notes?: string
}
export interface ReportPayload {
  userId: string
  title: string
  description: string
  type: string
  projectId: string | null
  projectName: string | null
  reportDate: Date | string
  totalHours: number
  blockers: string
  achievements: string[]
  tags: string[]
  nextDayPlan: string
  activities: ReportActivity[]
}

export interface ApiErrorResponse {
  status: number
  data: {
    success: boolean
    message: string
    error?: string
  }
}

export type TabNavigatorParamList = {
  [screenNames.HOME]: undefined;
  [screenNames.CHAT]: {
    id?: string;
    name?: string;
    conversationType?: string;
    item?: any;
    chatItemId?: string;
  };
  [screenNames.PROJECTS]: undefined;
  [screenNames.TASKS]: undefined;
  [screenNames.REPORTS]: undefined;
  [screenNames.EDIT_PROFILE]: undefined;
};

export type DrawerParamList = {
  [screenNames.Tab_NAVIGATION]: { screen: string; params?: any };
  [screenNames.ANALYTICS]: undefined;
  [screenNames.REPORTS]: undefined;
  [screenNames.SETTINGS]: undefined;
  [screenNames.TEAM]: undefined;
  [screenNames.CONTRACTS]: undefined;
  [screenNames.PROFILE]: undefined;
  [screenNames.TASK_MANAGEMENT]: undefined;
  [screenNames.TASK_DETAIL]: undefined;
};

export type PdfViewerRouteParams = {
  url: string;
  name?: string;
}

export interface ChatHeaderProps {
  data?: {
    name?: any;
  };
  onPressVideo?: () => void;
}

export interface Attachment {
  name?: string;
  type?: string;
  size?: number;
  url?: string;
}
export interface ReplyTo {
  content: string;
  messageId: ChatItem;
  senderName: string;
};
export interface ModalPosition {
  x?: any;
  y?: any;
  width?: any;
  height?: any;
}

export interface RenderChatItemProps {
  item: ChatItem;
  disableBlur?: boolean;
  onPressPaidReply?: () => void;
  sending?: boolean;
  members?: any[];
  onReply?: () => void;
}

export interface ChatItem {
  _id: string | any;
  sId?: string;
  chatId?: string;
  text?: string;
  seenBy?: string[];
  replyTo?: ReplyTo;
  audio?: boolean;
  contentType?: string;
  content?: string;
  attachments?: Attachment[];
  sender?: {
    _id: string | number;
    name?: string;
    avatar?: string
  }
  createdAt?: string | number;
  chatType?: string;
  sending?: boolean
  lastMessage?: { createdAt?: string | undefined }
  unreadCount?: {
    number: number
    length: number
  }
  members?: [{
    _id: string
    name: string
  }]
  pinned?: boolean
  pinnedAtForRequester?: string;
  name?: string
  senderName?: string;
  type?: string
  reactions: Reaction[]
  reactionsCount?: Record<string, number>;
  userSettings: any[]
  forwardedFrom: any
}


export interface BlurModalViewProps {
  visible: boolean;
  onClose: () => void;
  item: ChatItem;
  editEnable?: boolean;
  alreadyStarred?: boolean;
  starredmsg?: () => void;
  position: ModalPosition;
  isSender: boolean;
  onEdit?: () => void;
  onInfoPress?: () => void;
  onForwardPress?: () => void;
  addReaction?: any;
  onEmojiSelect: (emoji: string) => void;
  onReplyPress?: () => void;
}

export interface Reaction {
  userId: string;
  name: string;
  dp: string;
  emoji: string;
}

export interface ReactionSheetProps {
  data: Reaction[];
}

export type editChatDetailProps = {
  field: "name" | "description" | null;
  value: string;
  onChange: (val: string) => void;
  onSave: () => void;
  onClose: () => void;
  loading: boolean;
};

export interface MemberProps {
  userId: string;
  userName: string;
  userRole?: string;
  userAvatar?: string;
}
export interface ChatMembersProps {
  members?: Array<MemberProps>;
  onAddMember?: () => void;
  chatId: any
  isPastMember: boolean
  onRemoveMember?: (member: MemberProps) => void;
}
