import { CameraIcon, DocIcon, GalleryIcon } from "@/assets/svg"

export const image1 = `https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?_gl=1*1sy15tb*_ga*MTUyNjU3NTc0LjE3NTIwNDQ2NDM.*_ga_8JE65Q40S6*czE3NTUzMzc5MDgkbzQkZzEkdDE3NTUzMzc5MjAkajQ4JGwwJGgw`
export const image2 = `https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?_gl=1*1cfg8k3*_ga*MTUyNjU3NTc0LjE3NTIwNDQ2NDM.*_ga_8JE65Q40S6*czE3NTUzMzc5MDgkbzQkZzEkdDE3NTUzMzc5OTAkajU0JGwwJGgw`
export const image3 = `https://images.pexels.com/photos/2169434/pexels-photo-2169434.jpeg?_gl=1*1899au1*_ga*MTUyNjU3NTc0LjE3NTIwNDQ2NDM.*_ga_8JE65Q40S6*czE3NTUzMzc5MDgkbzQkZzEkdDE3NTUzMzgwMTAkajM0JGwwJGgw`
export const image4 = `https://images.pexels.com/photos/6762862/pexels-photo-6762862.jpeg?_gl=1*fxej0d*_ga*MTUyNjU3NTc0LjE3NTIwNDQ2NDM.*_ga_8JE65Q40S6*czE3NTUzMzc5MDgkbzQkZzEkdDE3NTUzMzgwNTUkajUyJGwwJGgw`
export const image5 = `https://images.pexels.com/photos/5589950/pexels-photo-5589950.jpeg?_gl=1*1jh8b4r*_ga*MTUyNjU3NTc0LjE3NTIwNDQ2NDM.*_ga_8JE65Q40S6*czE3NTUzMzc5MDgkbzQkZzEkdDE3NTUzMzgwODIkajI1JGwwJGgw`
export const image6 = `https://images.pexels.com/photos/27243650/pexels-photo-27243650.jpeg?_gl=1*e35b80*_ga*MTUyNjU3NTc0LjE3NTIwNDQ2NDM.*_ga_8JE65Q40S6*czE3NTUzMzc5MDgkbzQkZzEkdDE3NTUzMzgxMDMkajQkbDAkaDA.`
export const image7 = `https://images.pexels.com/photos/30720960/pexels-photo-30720960.jpeg?_gl=1*vig5m6*_ga*MTUyNjU3NTc0LjE3NTIwNDQ2NDM.*_ga_8JE65Q40S6*czE3NTUzMzc5MDgkbzQkZzEkdDE3NTUzMzgxMzIkajU5JGwwJGgw`


export const chatListData = [
  { chatUserId: "vZW35QaJRp6ZTSzXSHiV", chatId: "48781231-912a-4ad9-a5c4-d221fcec62d8", seen: false, lastMessage: "Image Received", name: "Furqan Hameed", type: "text", photo: image5 },
  { chatUserId: "KjDWwc47DRQtXOIdhxbt", chatId: "c56270fe-046d-4079-a249-9f521e4e181c", seen: false, lastMessage: "Video Received", name: "Ubada Zubair", type: "video", photo: image7 },
  { chatUserId: "GoOn6IoUTNb9jMOwPqDA", chatId: "fc5c729b-348b-401f-a78c-217ea15322f4", seen: true, lastMessage: "PDF Sent", name: "Alina", type: "pdf", photo: image1 },
  { chatUserId: "GoOn6IoUTNb9jMOwPqDA", chatId: "fc5c729b-348b-401f-a78c-217ea15322f5", seen: true, lastMessage: "Received a voice message", name: "Jasmin", type: "audio", photo: image3 },
];

export const dummyVideo = `https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4`
export const mediaOptions = [
  { icon: <CameraIcon />, title: 'Camera' },
  { icon: <GalleryIcon />, title: 'Library' },
  { icon: <DocIcon />, title: 'Document' }
];

export const DummyMessages = [
  {
    id: "dummyId10",
    delivered: false,
    mediaType: null,
    senderId: "dummySender2",
    seen: false,
    mediaUrl: null,
    reply_for: true,
    text: "That’s from Bali, I went last year.",
    type: "recieved",
  },
  {
    id: "dummyId9",
    delivered: false,
    mediaType: null,
    senderId: "dummySender1",
    seen: false,
    mediaUrl: null,
    reply_for: false,
    text: "These look beautiful! Which place is this?",
    type: "send",
  },
  {
    id: "dummyId8",
    delivered: false,
    mediaType: "image",
    senderId: "dummySender2",
    seen: false,
    mediaUrl: [
      "https://www.iforium.com/wp-content/uploads/Placeholder-Image-400.png",
      "https://www.iforium.com/wp-content/uploads/Placeholder-Image-400.png",
      "https://www.iforium.com/wp-content/uploads/Placeholder-Image-400.png",
    ],
    text: "Here are some from my last vacation too.",
    type: "recieved",
  },
  {
    id: "dummyId7",
    delivered: false,
    mediaType: null,
    senderId: "dummySender2",
    seen: false,
    mediaUrl: null,
    reply_for: false,
    paid_reply: false,
    locked: true,
    text: "I’d love to go on a trip like that someday!",
    type: "recieved",
  },
  {
    id: "dummyId6",
    delivered: false,
    mediaType: null,
    senderId: "dummySender1",
    seen: false,
    mediaUrl: null,
    reply_for: false,
    paid_reply: true,
    text: "Yeah, it was even better in person. Hiking up there was tough though 😅",
    type: "send",
  },
  {
    id: "dummyId5",
    delivered: false,
    mediaType: null,
    senderId: "dummySender2",
    seen: false,
    mediaUrl: null,
    reply_for: false,
    paid_reply: false,
    text: "No wonder, the view looks breathtaking!",
    type: "recieved",
  },
  {
    id: "dummyId4",
    delivered: false,
    mediaType: null,
    senderId: "dummySender1",
    seen: false,
    mediaUrl: null,
    reply_for: true,
    paid_reply: false,
    text: "I clicked it during my trip last weekend.",
    type: "send",
  },
  {
    id: "dummyId3",
    delivered: false,
    mediaType: "image",
    senderId: "dummySender2",
    seen: false,
    mediaUrl: ["https://www.iforium.com/wp-content/uploads/Placeholder-Image-400.png"],
    text: "Wow, that looks amazing! Where was this?",
    type: "recieved",
  },
  {
    id: "dummyId2",
    delivered: false,
    mediaType: "image",
    senderId: "dummySender1",
    seen: false,
    mediaUrl: ["https://www.iforium.com/wp-content/uploads/Placeholder-Image-400.png"],
    text: "This one’s my favorite shot.",
    type: "send",
  },
  {
    id: "dummyId1",
    delivered: false,
    mediaType: "image",
    senderId: "dummySender1",
    seen: false,
    mediaUrl: [
      "https://www.iforium.com/wp-content/uploads/Placeholder-Image-400.png",
      "https://www.iforium.com/wp-content/uploads/Placeholder-Image-400.png",
      "https://www.iforium.com/wp-content/uploads/Placeholder-Image-400.png",
      "https://www.iforium.com/wp-content/uploads/Placeholder-Image-400.png",
      "https://www.iforium.com/wp-content/uploads/Placeholder-Image-400.png",
    ],
    text: "Hey, check out these pictures I took today!",
    type: "send",
  },
  {
    id: "dummyId0d",
    delivered: false,
    mediaType: null,
    senderId: "dummySender1",
    seen: false,
    mediaUrl: null,
    reply_for: false,
    paid_reply: false,
    text: "Yeah, I went out earlier and clicked some pictures. Wanna see?",
    type: "send",
  },
  {
    id: "dummyId0c",
    delivered: false,
    mediaType: null,
    senderId: "dummySender2",
    seen: false,
    mediaUrl: null,
    reply_for: false,
    paid_reply: false,
    text: "Nice! Got any plans for the evening?",
    type: "recieved",
  },
  {
    id: "dummyId0b",
    delivered: false,
    mediaType: null,
    senderId: "dummySender1",
    seen: false,
    mediaUrl: null,
    reply_for: false,
    paid_reply: false,
    text: "Same here, it was a busy day but I managed to finish everything.",
    type: "send",
  },
  {
    id: "dummyId0a",
    delivered: false,
    mediaType: null,
    senderId: "dummySender2",
    seen: false,
    mediaUrl: null,
    reply_for: false,
    paid_reply: false,
    text: "Pretty good, just got back from work. You?",
    type: "recieved",
  },
  {
    id: "dummyId0",
    delivered: false,
    mediaType: null,
    senderId: "dummySender1",
    seen: false,
    mediaUrl: null,
    reply_for: false,
    paid_reply: false,
    text: "Hey! How’s your day going?",
    type: "send",
  },
];



export const DummyVideoMessage = [
  { id: "dummyId10", delivered: false, mediaType: "video", senderId: "dummySender1", seen: false, mediaUrl: ["https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"], text: "Video message.", type: "recieved" },
  { id: "dummyId10", delivered: false, mediaType: "video", senderId: "dummySender1", seen: false, mediaUrl: ["https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"], text: "Video message.", type: "send" }
];
export const DummyVoiceMessages = [
  { id: "dummyId10", delivered: false, mediaType: "audio", senderId: "dummySender1", seen: false, mediaUrl: ["https://codeskulptor-demos.commondatastorage.googleapis.com/GalaxyInvaders/theme_01.mp3"], text: "Another audio message.", type: "received" },
  { id: "dummyId11", delivered: false, mediaType: "audio", senderId: "dummySender1", seen: false, mediaUrl: ["https://codeskulptor-demos.commondatastorage.googleapis.com/GalaxyInvaders/theme_01.mp3"], text: "Another audio message.", type: "send" },
  { id: "dummyId30", delivered: true, senderId: "system", seen: false, temporaryText: "Temporary messages are active and will disappear in 24 hours. Click to change.", messageType: "temporary", isDisappearing: true, duration: "24h", actionRequired: true, type: "send" }
];

export const DummyPdfMessages = [
  { id: "dummyId7", delivered: false, mediaType: "document", senderId: "dummySender1", seen: false, mediaUrl: ["https://example.com/media/document.pdf"], text: "Here's a PDF document.", type: "send" },
  { id: "dummyId7", delivered: false, mediaType: "document", senderId: "dummySender1", seen: false, mediaUrl: ["https://example.com/media/document.pdf"], text: "Here's a PDF document.", type: "recieved" },
  { id: "dummyId7", delivered: false, mediaType: "document", senderId: "dummySender1", seen: false, mediaUrl: ["https://example.com/media/document.csv"], text: "Here's a PDF document.", type: "send" },
  { id: "dummyId7", delivered: false, mediaType: "document", senderId: "dummySender1", seen: false, mediaUrl: ["https://example.com/media/document.pdf"], text: "Here's a PDF document.", type: "recieved" }
];


// Mock data
export const mockProjects = [
  {
    id: "PROJ-001",
    title: "E-commerce Platform Development",
    description: "A comprehensive e-commerce platform with user management, product catalog, shopping cart, and payment integration.",
    status: "Design",
    platForm: "Web",
    backend: "Node.js",
    priority: "high",
    startDate: "2024-01-15T00:00:00.000Z",
    endDate: "2024-06-30T00:00:00.000Z",
    clientName: "TechCorp Solutions",
    clientEmail: "contact@techcorp.com",
    budget: 50000,
    progress: 35,
    team: [
      {
        id: "assign-1",
        userId: "EMP-001",
        userName: "Mike Chen",
        userRole: "dev",
        assignedAt: "2024-01-15T00:00:00.000Z",
        status: "active"
      },
      {
        id: "assign-2",
        userId: "EMP-002",
        userName: "Sarah Wilson",
        userRole: "pm",
        assignedAt: "2024-01-15T00:00:00.000Z",
        status: "active"
      },
      {
        id: "assign-3",
        userId: "EMP-003",
        userName: "Emily Davis",
        userRole: "dev",
        assignedAt: "2024-01-20T00:00:00.000Z",
        status: "active"
      }
    ],
    tasks: [
      {
        id: "TASK-001",
        title: "Implement user authentication system",
        description: "Create JWT-based authentication with login, logout, and password reset functionality",
        status: "done",
        priority: "high",
        assigneeId: "EMP-001",
        assigneeName: "Mike Chen",
        estimatedHours: 40,
        actualHours: 38,
        dueDate: "2024-02-15T00:00:00.000Z",
        createdAt: "2024-01-16T00:00:00.000Z",
        updatedAt: "2024-02-10T00:00:00.000Z"
      },
      {
        id: "TASK-002",
        title: "Design product catalog UI",
        description: "Create responsive product listing with filters, search, and pagination",
        status: "done",
        priority: "medium",
        assigneeId: "EMP-001",
        assigneeName: "Mike Chen",
        estimatedHours: 32,
        actualHours: 30,
        dueDate: "2024-02-20T00:00:00.000Z",
        createdAt: "2024-01-18T00:00:00.000Z",
        updatedAt: "2024-02-12T00:00:00.000Z"
      },
      {
        id: "TASK-003",
        title: "Setup payment gateway integration",
        description: "Integrate Stripe payment gateway for secure online transactions",
        status: "in-progress",
        priority: "high",
        assigneeId: "EMP-003",
        assigneeName: "Emily Davis",
        estimatedHours: 48,
        actualHours: 20,
        dueDate: "2024-03-15T00:00:00.000Z",
        createdAt: "2024-01-25T00:00:00.000Z",
        updatedAt: "2024-02-08T00:00:00.000Z"
      }
    ],
    reports: [
      {
        id: "REP-001",
        title: "Sprint 1 Completion Report",
        description: "Summary of completed tasks and progress in Sprint 1",
        type: "weekly",
        status: "approved",
        submittedBy: "EMP-002",
        submittedAt: "2024-02-10T00:00:00.000Z",
        createdAt: "2024-02-10T00:00:00.000Z",
        updatedAt: "2024-02-10T00:00:00.000Z"
      }
    ],
    comments: [
      {
        id: "comment-1",
        content: "Authentication system is working perfectly. Great job Mike!",
        authorId: "EMP-002",
        authorName: "Sarah Wilson",
        createdAt: "2024-02-10T00:00:00.000Z",
        updatedAt: "2024-02-10T00:00:00.000Z"
      }
    ],
    documents: [
      {
        id: "doc-1",
        name: "Project Requirements.pdf",
        type: "pdf",
        url: "/documents/requirements.pdf",
        uploadedBy: "EMP-002",
        uploadedAt: "2024-01-15T00:00:00.000Z",
        size: 2048576
      }
    ],
    tags: ["e-commerce", "web-app", "payment", "authentication"],
    createdAt: "2024-01-15T09:00:00.000Z",
    updatedAt: "2024-02-12T16:30:00.000Z"
  },
  {
    id: "PROJ-002",
    title: "Mobile Banking App",
    description: "A secure mobile banking application with biometric authentication, transaction history, and fund transfer capabilities.",
    status: "planning",
    platForm: "Mobile",
    backend: "Django",
    priority: "urgent",
    startDate: "2024-03-01T00:00:00.000Z",
    endDate: "2024-09-30T00:00:00.000Z",
    clientName: "BankSecure Inc",
    clientEmail: "projects@banksecure.com",
    budget: 75000,
    progress: 15,
    team: [
      {
        id: "assign-4",
        userId: "EMP-004",
        userName: "David Brown",
        userRole: "dev",
        assignedAt: "2024-02-15T00:00:00.000Z",
        status: "active"
      },
      {
        id: "assign-5",
        userId: "EMP-005",
        userName: "Linda Grey",
        userRole: "pm",
        assignedAt: "2024-02-15T00:00:00.000Z",
        status: "active"
      },
      {
        id: "assign-6",
        userId: "EMP-006",
        userName: "Tom Lee",
        userRole: "dev",
        assignedAt: "2024-02-20T00:00:00.000Z",
        status: "active"
      }
    ],
    tasks: [
      {
        id: "TASK-004",
        title: "Design onboarding flow",
        description: "Create user-friendly onboarding experience with KYC verification",
        status: "in-progress",
        priority: "high",
        assigneeId: "EMP-006",
        assigneeName: "Tom Lee",
        estimatedHours: 56,
        actualHours: 24,
        dueDate: "2024-04-15T00:00:00.000Z",
        createdAt: "2024-02-25T00:00:00.000Z",
        updatedAt: "2024-02-08T00:00:00.000Z"
      },
      {
        id: "TASK-005",
        title: "Implement biometric authentication",
        description: "Integrate fingerprint and face recognition for secure login",
        status: "todo",
        priority: "high",
        assigneeId: "EMP-004",
        assigneeName: "David Brown",
        estimatedHours: 64,
        actualHours: 0,
        dueDate: "2024-05-15T00:00:00.000Z",
        createdAt: "2024-02-28T00:00:00.000Z",
        updatedAt: "2024-02-28T00:00:00.000Z"
      }
    ],
    reports: [
      {
        id: "REP-002",
        title: "Project Planning Report",
        description: "Initial project planning and requirement analysis",
        type: "monthly",
        status: "draft",
        submittedBy: "EMP-005",
        submittedAt: "2024-02-28T00:00:00.000Z",
        createdAt: "2024-02-28T00:00:00.000Z",
        updatedAt: "2024-02-28T00:00:00.000Z"
      }
    ],
    comments: [
      {
        id: "comment-2",
        content: "Security requirements are very strict. We need to ensure compliance with banking regulations.",
        authorId: "EMP-005",
        authorName: "Linda Grey",
        createdAt: "2024-02-28T00:00:00.000Z",
        updatedAt: "2024-02-28T00:00:00.000Z"
      }
    ],
    documents: [
      {
        id: "doc-2",
        name: "Security Requirements.docx",
        type: "doc",
        url: "/documents/security-requirements.docx",
        uploadedBy: "EMP-005",
        uploadedAt: "2024-02-28T00:00:00.000Z",
        size: 1536000
      }
    ],
    tags: ["mobile", "banking", "security", "biometric"],
    createdAt: "2024-02-15T10:00:00.000Z",
    updatedAt: "2024-02-28T14:15:00.000Z"
  },
  {
    id: "PROJ-003",
    title: "AI-Powered Analytics Dashboard",
    description: "An intelligent dashboard that provides real-time analytics and predictive insights using machine learning algorithms.",
    status: "Frontend Dev",
    priority: "medium",
    backend: "Node.js",
    platForm: "Web + Mobile",
    startDate: "2024-02-01T00:00:00.000Z",
    endDate: "2024-08-31T00:00:00.000Z",
    clientName: "DataInsight Corp",
    clientEmail: "dev@datainsight.com",
    budget: 60000,
    progress: 25,
    team: [
      {
        id: "assign-7",
        userId: "EMP-007",
        userName: "Alex Turner",
        userRole: "dev",
        assignedAt: "2024-02-01T00:00:00.000Z",
        status: "active"
      },
      {
        id: "assign-8",
        userId: "EMP-008",
        userName: "Rachel Green",
        userRole: "pm",
        assignedAt: "2024-02-01T00:00:00.000Z",
        status: "active"
      },
      {
        id: "assign-9",
        userId: "EMP-009",
        userName: "Marcus Johnson",
        userRole: "dev",
        assignedAt: "2024-02-05T00:00:00.000Z",
        status: "active"
      },
      {
        id: "assign-10",
        userId: "EMP-010",
        userName: "Sophie Chen",
        userRole: "dev",
        assignedAt: "2024-02-10T00:00:00.000Z",
        status: "active"
      },
      {
        id: "assign-11",
        userId: "EMP-011",
        userName: "Lucas Mendes",
        userRole: "dev",
        assignedAt: "2024-02-15T00:00:00.000Z",
        status: "active"
      }
    ],
    tasks: [
      {
        id: "TASK-006",
        title: "Setup machine learning pipeline",
        description: "Configure ML infrastructure and data processing pipeline",
        status: "done",
        priority: "high",
        assigneeId: "EMP-007",
        assigneeName: "Alex Turner",
        estimatedHours: 48,
        actualHours: 45,
        dueDate: "2024-03-01T00:00:00.000Z",
        createdAt: "2024-02-01T00:00:00.000Z",
        updatedAt: "2024-02-28T00:00:00.000Z"
      },
      {
        id: "TASK-007",
        title: "Design data filters UI",
        description: "Create interactive filters for data visualization and analysis",
        status: "in-progress",
        priority: "medium",
        assigneeId: "EMP-011",
        assigneeName: "Lucas Mendes",
        estimatedHours: 40,
        actualHours: 18,
        dueDate: "2024-03-15T00:00:00.000Z",
        createdAt: "2024-02-10T00:00:00.000Z",
        updatedAt: "2024-02-08T00:00:00.000Z"
      },
      {
        id: "TASK-008",
        title: "Implement real-time data streaming",
        description: "Create WebSocket connections for live data updates",
        status: "todo",
        priority: "high",
        assigneeId: "EMP-009",
        assigneeName: "Marcus Johnson",
        estimatedHours: 56,
        actualHours: 0,
        dueDate: "2024-04-01T00:00:00.000Z",
        createdAt: "2024-02-15T00:00:00.000Z",
        updatedAt: "2024-02-15T00:00:00.000Z"
      }
    ],
    reports: [
      {
        id: "REP-003",
        title: "ML Pipeline Setup Report",
        description: "Machine learning infrastructure setup completion report",
        type: "weekly",
        status: "approved",
        submittedBy: "EMP-007",
        submittedAt: "2024-02-28T00:00:00.000Z",
        createdAt: "2024-02-28T00:00:00.000Z",
        updatedAt: "2024-02-28T00:00:00.000Z"
      }
    ],
    comments: [
      {
        id: "comment-3",
        content: "ML pipeline is working great! Data processing is much faster now.",
        authorId: "EMP-008",
        authorName: "Rachel Green",
        createdAt: "2024-02-28T00:00:00.000Z",
        updatedAt: "2024-02-28T00:00:00.000Z"
      }
    ],
    documents: [
      {
        id: "doc-3",
        name: "ML Architecture.pdf",
        type: "pdf",
        url: "/documents/ml-architecture.pdf",
        uploadedBy: "EMP-007",
        uploadedAt: "2024-02-28T00:00:00.000Z",
        size: 3145728
      }
    ],
    tags: ["AI", "analytics", "dashboard", "machine-learning"],
    createdAt: "2024-02-01T11:00:00.000Z",
    updatedAt: "2024-02-28T15:45:00.000Z"
  }
];
export const projectStatus = [
  { _id: 1, name: "Planning", value: "planning" },
  { _id: 2, name: "Figma Design", value: "figma" },
  { _id: 3, name: "Frontend Development", value: "frontend" },
  { _id: 4, name: "Backend Development", value: "backend" },
  { _id: 5, name: "Testing", value: "testing" },
  { _id: 6, name: "Blocked", value: "blocked" },
  { _id: 7, name: "On Hold", value: "on-hold" },
  { _id: 8, name: "Stopped", value: "stopped" },
  { _id: 9, name: "Completed", value: "completed" },
]

export const reportStatus = [
  { _id: 1, name: "All Status", value: undefined  },
  { _id: 2, name: "Draft", value: "draft" },
  { _id: 3, name: "Submitted", value: "submitted" },
  { _id: 4, name: "Approved", value: "approved" },
  { _id: 5, name: "Rejected", value: "rejected" },
]

export const chatTypeData = [
  { _id: 1, name: 'Team Chat (Inhouse)', value: 'inhouse' },
  { _id: 2, name: 'Client Chat', value: 'client' },
  { _id: 3, name: 'Both (Team + Client)', value: 'both' },
]
export const prioritiesData = [
  { _id: 1, name: 'All Priorities', value: undefined },
  { _id: 2, name: 'Low', value: 'low' },
  { _id: 3, name: 'Medium', value: 'medium' },
  { _id: 4, name: 'High', value: 'high' },
  { _id: 5, name: 'Critical', value: 'critical' },
]

export const taskPriorities = [
  { _id: 2, name: 'Low', value: 'low' },
  { _id: 3, name: 'Medium', value: 'medium' },
  { _id: 4, name: 'High', value: 'high' },
  { _id: 5, name: 'Critical', value: 'critical' },
]

export const projectCategories = [
  { _id: 1, name: "Development", value: "development" },
  { _id: 2, name: "Testing", value: "testing" },
  { _id: 3, name: "Design", value: "design" },
  { _id: 4, name: "Documentation", value: "documentation" },
  { _id: 5, name: "Review", value: "review" },
  { _id: 6, name: "Deployment", value: "deployment" },
  { _id: 7, name: "Maintenance", value: "maintenance" },
  { _id: 8, name: "Research", value: "research" },
  { _id: 9, name: "Other", value: "other" },
];

export const reportType = [
  { _id: 1, name: "Daily Report", value: "daily" },
  { _id: 2, name: "Sprint Report", value: "sprint" },
  { _id: 3, name: "Project Report", value: "project" },
  { _id: 4, name: "Team Report", value: "team" },
  { _id: 5, name: "Custom Report", value: "custom" },
];

export const typeFilterType = [
  { _id: 1, name: 'All Types', value: undefined },
  { _id: 1, name: "Daily Report", value: "daily" },
  { _id: 2, name: "Sprint Report", value: "sprint" },
  { _id: 3, name: "Project Report", value: "project" },
  { _id: 4, name: "Team Report", value: "team" },
  { _id: 5, name: "Custom Report", value: "custom" },
];

export const activityTypes = [
  { _id: 1, name: "Task Work", value: "task" },
  { _id: 2, name: "R&D", value: "rnd" },
  { _id: 3, name: "Blocker Resolution", value: "blocker" },
  { _id: 4, name: "Bug Fix", value: "fix" },
  { _id: 5, name: "Testing", value: "testing" },
  { _id: 6, name: "Meeting", value: "meeting" },
  { _id: 7, name: "Code Review", value: "code-review" },
  { _id: 8, name: "Setup/Config", value: "setup" },
  { _id: 9, name: "Onboarding", value: "onboard" },
  { _id: 10, name: "Other", value: "other" },
];

export const rolesData = [
  { _id: 1, name: 'All Roles', value: undefined },
  { _id: 2, name: 'Project Manager', value: "pm" },
  { _id: 3, name: 'Developer', value: 'dev' },
  { _id: 4, name: 'QA Engineer', value: 'qa' },
  { _id: 5, name: 'Client', value: 'client' },
  { _id: 6, name: 'Customer Success', value: 'csm' },
  { _id: 7, name: 'HR Manager', value: 'hr' },
]
export const departmentsData = [
  { _id: 1, name: 'All Departments', value: undefined },
  { _id: 2, name: 'Engineering', value: "Engineering" },
  { _id: 3, name: 'Qaulity Assurance', value: 'Qaulity Assurance' },
  { _id: 4, name: 'Design', value: 'Design' },
  { _id: 5, name: 'Management', value: 'Management' },
  { _id: 6, name: 'Human Resources', value: 'Human Resources' },
  { _id: 7, name: 'Customer Success', value: 'Customer Success' },
  { _id: 8, name: 'Marketng', value: 'Marketng' },
  { _id: 9, name: 'Sales', value: 'Sales' },
]
export const techStacksData = [
  { _id: 1, name: "React", value: "React" },
  { _id: 2, name: "Next.js", value: "Next.js" },
  { _id: 3, name: "Vue.js", value: "Vue.js" },
  { _id: 4, name: "Angular", value: "Angular" },
  { _id: 5, name: "Node.js", value: "Node.js" },
  { _id: 6, name: "Python", value: "Python" },
  { _id: 7, name: "Django", value: "Django" },
  { _id: 8, name: "Flask", value: "Flask" },
  { _id: 9, name: "Java", value: "Java" },
  { _id: 10, name: "Spring Boot", value: "Spring Boot" },
  { _id: 11, name: "C#", value: "C#" },
  { _id: 12, name: ".NET", value: ".NET" },
  { _id: 13, name: "PHP", value: "PHP" },
  { _id: 14, name: "Laravel", value: "Laravel" },
  { _id: 15, name: "Ruby on Rails", value: "Ruby on Rails" },
  { _id: 16, name: "Go", value: "Go" },
  { _id: 17, name: "Rust", value: "Rust" },
  { _id: 18, name: "Swift", value: "Swift" },
  { _id: 19, name: "Kotlin", value: "Kotlin" },
  { _id: 20, name: "Flutter", value: "Flutter" },
  { _id: 21, name: "React Native", value: "React Native" },
  { _id: 22, name: "MongoDB", value: "MongoDB" },
  { _id: 23, name: "PostgreSQL", value: "PostgreSQL" },
  { _id: 24, name: "MySQL", value: "MySQL" },
  { _id: 25, name: "Redis", value: "Redis" },
  { _id: 26, name: "AWS", value: "AWS" },
  { _id: 27, name: "Azure", value: "Azure" },
  { _id: 28, name: "GCP", value: "GCP" },
  { _id: 29, name: "Docker", value: "Docker" },
  { _id: 30, name: "Kubernetes", value: "Kubernetes" },
];
export const experienceLevelsData = [
  { _id: 1, name: "Junior (0-2 years)", value: "junior" },
  { _id: 2, name: "Intermediate (2-5 years)", value: "intermediate" },
  { _id: 3, name: "Senior (5+ years)", value: "senior" },
];
export const platformsData = [
  { _id: 1, name: "Web", value: "web" },
  { _id: 2, name: "Mobile", value: "mobile" },
  { _id: 3, name: "Web & Mobile", value: "web-mobile" },
  { _id: 4, name: "Desktop", value: "desktop" },
];
export const bakcendTecsData = [
  { _id: 1, name: "Node.js", value: "Node.js" },
  { _id: 2, name: "Django", value: "Django" },
  { _id: 3, name: "Laravel", value: "Laravel" },
  { _id: 4, name: ".NET", value: ".NET" },
  { _id: 5, name: "Java Spring", value: "Java Spring" },
];
export const frontendTecsData = [
  { _id: 1, name: "React", value: "React" },
  { _id: 2, name: "Next.js", value: "Next.js" },
  { _id: 3, name: "Vue.js", value: "Vue.js" },
  { _id: 4, name: "Angular", value: "Angular" },
  { _id: 5, name: "HTML", value: "HTML" },
  { _id: 6, name: "CSS", value: "CSS" },
];
export const statusesData = [
  { _id: 1, name: "Planning", value: "planning" },
  { _id: 2, name: "Figma Design", value: "figma" },
  { _id: 3, name: "Frontend Development", value: "frontend" },
  { _id: 4, name: "Backend Development", value: "backend" },
  { _id: 5, name: "Testing", value: "testing" },
  { _id: 6, name: "Blocked", value: "blocked" },
  { _id: 7, name: "On Hold", value: "on-hold" },
  { _id: 8, name: "Stopped", value: "stopped" },
  { _id: 9, name: "Completed", value: "completed" },
];

export const termsData = [
  {
    id: 1,
    title: "Acceptance of Terms",
    description:
      "By accessing and using this application, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.",
  },
  {
    id: 2,
    title: "Use License",
    description:
      "Permission is granted to temporarily download one copy of the materials on our application for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:",
    features: [
      "modify or copy the materials",
      "use the materials for any commercial purpose",
      "attempt to reverse engineer or create derivative works of the materials",
      "remove any copyright or other proprietary notations",
    ],
  },
  {
    id: 3,
    title: "User Accounts",
    description:
      "When you create an account with us, you must provide information that is accurate, complete, and current at all times. You are responsible for safeguarding the password and for all activities that occur under your account.",
  },
  {
    id: 4,
    title: "Privacy Policy",
    description:
      "Your privacy is important to us. Please review our Privacy Policy, which also governs your use of the service, to understand our practices.",
  },
  {
    id: 5,
    title: "Prohibited Uses",
    description:
      "You may not use our service for any unlawful purpose or to solicit others to perform unlawful acts, violate any international, federal, provincial, or state regulations, rules, laws, or local ordinances.",
  },
  {
    id: 6,
    title: "Content",
    description:
      "Our service allows you to post, link, store, share and otherwise make available certain information, text, graphics, videos, or other material. You are responsible for the content that you post to the service.",
  },
  {
    id: 7,
    title: "Termination",
    description:
      "We may terminate or suspend your account and bar access to the service immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever.",
  },
  {
    id: 8,
    title: "Contact Information",
    description:
      "If you have any questions about these Terms and Conditions, please contact us at legal@ourapp.com",
  },
];
export const privacyPolicyData = [
  {
    id: 1,
    title: "Information We Collect",
    description:
      "We may collect the following types of information:",
    features: [
      "Account Information: Name, email address, phone number, company/organization details.",
      "Project Data: Tasks, documents, messages, and files shared within the PMS app.",
      "Usage Information: Device details, app activity, and login sessions.",
      "Optional Data: Profile photo or additional details you choose to provide.",
    ],
  },
  {
    id: 2,
    title: "How We Use Your Information",
    description:
      "Your data may be used for the following purposes:",
    features: [
      "To manage your account and enable project collaboration.",
      "To provide notifications and updates about tasks, deadlines, and projects.",
      "To ensure system security and prevent unauthorized access.",
      "To improve app performance and user experience.",
    ],
  },
  {
    id: 3,
    title: "Sharing & Disclosure",
    features: [
      "We do not sell or trade your personal information.",
      "Data may be shared only with trusted third-party services (cloud storage, analytics, communication tools) that help us operate the PMS.",
      "We may disclose data when legally required by government authorities or court orders.",
    ],
  },
  {
    id: 4,
    title: " Data Security",
    features: [
      "We use encryption, secure servers, and access control to protect your data.",
      "Only authorized personnel can access sensitive project information.",
      "While we strive to protect your data, no digital system is 100% secure.",
    ],
  },
  {
    id: 5,
    title: "Your Rights",
    description: "You have the right to:",
    features: [
      "Access, update, or delete your personal data.",
      "Request copies of your stored information.",
      "Opt out of non-essential emails or notifications.",
    ],
  },
  {
    id: 6,
    title: "Policy Updates",
    description:
      `We may update this Privacy Policy from time to time. Any updates will be posted in the app with a new "Last Updated" date.`,
  },
  {
    id: 7,
    title: "Contact",
    description:
      `If you have questions about this Privacy Policy or how your data is handled, please contact us: 📧 support@fabtechsol.com🌐 www.fabtechsol.com`,
  },
];