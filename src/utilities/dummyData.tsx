import { CameraIcon, DocIcon, GalleryIcon } from "@/assets/svg"

export const image1 = `https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?_gl=1*1sy15tb*_ga*MTUyNjU3NTc0LjE3NTIwNDQ2NDM.*_ga_8JE65Q40S6*czE3NTUzMzc5MDgkbzQkZzEkdDE3NTUzMzc5MjAkajQ4JGwwJGgw`
const image2 = `https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?_gl=1*1cfg8k3*_ga*MTUyNjU3NTc0LjE3NTIwNDQ2NDM.*_ga_8JE65Q40S6*czE3NTUzMzc5MDgkbzQkZzEkdDE3NTUzMzc5OTAkajU0JGwwJGgw`
const image3 = `https://images.pexels.com/photos/2169434/pexels-photo-2169434.jpeg?_gl=1*1899au1*_ga*MTUyNjU3NTc0LjE3NTIwNDQ2NDM.*_ga_8JE65Q40S6*czE3NTUzMzc5MDgkbzQkZzEkdDE3NTUzMzgwMTAkajM0JGwwJGgw`
const image4 = `https://images.pexels.com/photos/6762862/pexels-photo-6762862.jpeg?_gl=1*fxej0d*_ga*MTUyNjU3NTc0LjE3NTIwNDQ2NDM.*_ga_8JE65Q40S6*czE3NTUzMzc5MDgkbzQkZzEkdDE3NTUzMzgwNTUkajUyJGwwJGgw`
const image5 = `https://images.pexels.com/photos/5589950/pexels-photo-5589950.jpeg?_gl=1*1jh8b4r*_ga*MTUyNjU3NTc0LjE3NTIwNDQ2NDM.*_ga_8JE65Q40S6*czE3NTUzMzc5MDgkbzQkZzEkdDE3NTUzMzgwODIkajI1JGwwJGgw`
const image6 = `https://images.pexels.com/photos/27243650/pexels-photo-27243650.jpeg?_gl=1*e35b80*_ga*MTUyNjU3NTc0LjE3NTIwNDQ2NDM.*_ga_8JE65Q40S6*czE3NTUzMzc5MDgkbzQkZzEkdDE3NTUzMzgxMDMkajQkbDAkaDA.`
const image7 = `https://images.pexels.com/photos/30720960/pexels-photo-30720960.jpeg?_gl=1*vig5m6*_ga*MTUyNjU3NTc0LjE3NTIwNDQ2NDM.*_ga_8JE65Q40S6*czE3NTUzMzc5MDgkbzQkZzEkdDE3NTUzMzgxMzIkajU5JGwwJGgw`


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
