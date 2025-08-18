export const image1 = `https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?_gl=1*1sy15tb*_ga*MTUyNjU3NTc0LjE3NTIwNDQ2NDM.*_ga_8JE65Q40S6*czE3NTUzMzc5MDgkbzQkZzEkdDE3NTUzMzc5MjAkajQ4JGwwJGgw`
const image2 = `https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?_gl=1*1cfg8k3*_ga*MTUyNjU3NTc0LjE3NTIwNDQ2NDM.*_ga_8JE65Q40S6*czE3NTUzMzc5MDgkbzQkZzEkdDE3NTUzMzc5OTAkajU0JGwwJGgw`
const image3 = `https://images.pexels.com/photos/2169434/pexels-photo-2169434.jpeg?_gl=1*1899au1*_ga*MTUyNjU3NTc0LjE3NTIwNDQ2NDM.*_ga_8JE65Q40S6*czE3NTUzMzc5MDgkbzQkZzEkdDE3NTUzMzgwMTAkajM0JGwwJGgw`
const image4 = `https://images.pexels.com/photos/6762862/pexels-photo-6762862.jpeg?_gl=1*fxej0d*_ga*MTUyNjU3NTc0LjE3NTIwNDQ2NDM.*_ga_8JE65Q40S6*czE3NTUzMzc5MDgkbzQkZzEkdDE3NTUzMzgwNTUkajUyJGwwJGgw`
const image5 = `https://images.pexels.com/photos/5589950/pexels-photo-5589950.jpeg?_gl=1*1jh8b4r*_ga*MTUyNjU3NTc0LjE3NTIwNDQ2NDM.*_ga_8JE65Q40S6*czE3NTUzMzc5MDgkbzQkZzEkdDE3NTUzMzgwODIkajI1JGwwJGgw`
const image6 = `https://images.pexels.com/photos/27243650/pexels-photo-27243650.jpeg?_gl=1*e35b80*_ga*MTUyNjU3NTc0LjE3NTIwNDQ2NDM.*_ga_8JE65Q40S6*czE3NTUzMzc5MDgkbzQkZzEkdDE3NTUzMzgxMDMkajQkbDAkaDA.`
const image7 = `https://images.pexels.com/photos/30720960/pexels-photo-30720960.jpeg?_gl=1*vig5m6*_ga*MTUyNjU3NTc0LjE3NTIwNDQ2NDM.*_ga_8JE65Q40S6*czE3NTUzMzc5MDgkbzQkZzEkdDE3NTUzMzgxMzIkajU5JGwwJGgw`


export const chatListData = [
	{ chatUserId: "vZW35QaJRp6ZTSzXSHiV", chatId: "48781231-912a-4ad9-a5c4-d221fcec62d8", seen: false, lastMessage: "Image Received", name: "Qadir Ali", type: "text", photo: image1 },
	{ chatUserId: "KjDWwc47DRQtXOIdhxbt", chatId: "c56270fe-046d-4079-a249-9f521e4e181c", seen: false, lastMessage: "Video Received", name: "Sami", type: "video", photo: image7 },
	{ chatUserId: "GoOn6IoUTNb9jMOwPqDA", chatId: "fc5c729b-348b-401f-a78c-217ea15322f3", seen: true, lastMessage: "Location Sent", name: "John", type: "location", photo: image5 },
	{ chatUserId: "GoOn6IoUTNb9jMOwPqDA", chatId: "fc5c729b-348b-401f-a78c-217ea15322f4", seen: true, lastMessage: "PDF Sent", name: "John", type: "pdf", photo: image4 },
	{ chatUserId: "GoOn6IoUTNb9jMOwPqDA", chatId: "fc5c729b-348b-401f-a78c-217ea15322f5", seen: true, lastMessage: "Received a voice message", name: "John", type: "audio", photo: image3 },
	{ chatUserId: "GoOn6IoUTNb9jMOwPqDA", chatId: "fc5c729b-348b-401f-a78c-217ea15322f6", seen: true, lastMessage: "Received a contact", name: "John", type: "contact", photo: image6 },
	{ chatUserId: "GoOn6IoUTNb9jMOwPqDA", chatId: "fc5c729b-348b-401f-a78c-217ea15322f6", seen: true, lastMessage: "Create a poll", name: "John", type: "pollMessage", photo: image2 },

];

export const dummyVideo = `https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4`
export const mediaOptions = [
	{ icon: '', title: 'Camera' },
	{ icon: '', title: 'Library' },
	{ icon: '', title: 'Document' }
];

export const DummyMessages = [
	{ id: "dummyId1", delivered: false, mediaType: "image", senderId: "dummySender1", seen: false, mediaUrl: ["https://www.iforium.com/wp-content/uploads/Placeholder-Image-400.png", "https://www.iforium.com/wp-content/uploads/Placeholder-Image-400.png", "https://www.iforium.com/wp-content/uploads/Placeholder-Image-400.png", "https://www.iforium.com/wp-content/uploads/Placeholder-Image-400.png", "https://www.iforium.com/wp-content/uploads/Placeholder-Image-400.png"], text: "This is a sample message with an image.", type: "send" },
	{ id: "dummyId2", delivered: false, mediaType: "image", senderId: "dummySender1", seen: false, mediaUrl: ["https://www.iforium.com/wp-content/uploads/Placeholder-Image-400.png"], text: "Another sample image message.", type: "send" },
	{ id: "dummyId2", delivered: false, mediaType: "image", senderId: "dummySender1", seen: false, mediaUrl: ["https://www.iforium.com/wp-content/uploads/Placeholder-Image-400.png"], text: "Another sample image message.", type: "recieved" },
	{ id: "dummyId3", delivered: false, mediaType: null, senderId: "dummySender1", seen: false, mediaUrl: null, reply_for: true, paid_reply: false, text: "Text message without media.", type: "send" },
	{ id: "dummyId4", delivered: false, mediaType: null, senderId: "dummySender1", seen: false, mediaUrl: null, reply_for: false, paid_reply: false, text: "Another text message.", type: "recieved" },
	{ id: "dummyId4", delivered: false, mediaType: null, senderId: "dummySender1", seen: false, mediaUrl: null, reply_for: false, paid_reply: true, text: "Phasellus rhoncus sapien vitae dolor fermentum ultrices. Integer viverra odio eget dolor mollis, vitae elementum massa lobortis. Nullam euismod mauris sit amet vehicula dictum.", type: "send" },
	{ id: "dummyId4", delivered: false, mediaType: null, senderId: "dummySender1", seen: false, mediaUrl: null, reply_for: false, paid_reply: false, locked: true, text: "Phasellus rhoncus sapien vitae dolor fermentum ultrices. Integer viverra odio eget dolor mollis, vitae elementum massa lobortis. Nullam euismod mauris sit amet vehicula dictum.", type: "recieved" },
	{ id: "dummyId5", delivered: false, mediaType: "image", senderId: "dummySender2", seen: false, mediaUrl: ["https://www.iforium.com/wp-content/uploads/Placeholder-Image-400.png", "https://www.iforium.com/wp-content/uploads/Placeholder-Image-400.png", "https://www.iforium.com/wp-content/uploads/Placeholder-Image-400.png"], text: "Sample image sent by another user.", type: "recieved" },
	{ id: "dummyId6", delivered: false, mediaType: null, senderId: "dummySender2", seen: false, mediaUrl: null, reply_for: false, text: "A simple text message.", type: "send" },
	{ id: "dummyId9", delivered: false, mediaType: null, senderId: "dummySender2", seen: false, mediaUrl: null, reply_for: true, text: "Just a text message.", type: "recieved" }
];