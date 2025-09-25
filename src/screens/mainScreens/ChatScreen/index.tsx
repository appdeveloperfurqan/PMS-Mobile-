import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
    KeyboardAvoidingView,
    View,
    Platform,
    FlatList,
    Dimensions,
    ActivityIndicator,
    Keyboard,
} from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';
import { useNavigation, useRoute, RouteProp, useFocusEffect } from '@react-navigation/native';
import ChatHeader from '@/components/chatScreen/ChatHeader';
import { AppText, RbSheetComponet } from '@/core';
import ReplyCard from '@/components/chatScreen/ReplyCard';
import ChatSenderComp from '@/components/chatScreen/ChatSenderComp';
import AppWrapper from '@/core/AppWrapper';
import { colors, hp, wp } from '@/theme';
import globalStyles from '@/styles/globalStyles';
import MessageInfo from '@/components/chatScreen/MessageInfo';
import ChatActionSheet from '@/components/chatScreen/ChatActionSheet';
import { DummyMessages, mediaOptions } from '@/utilities/dummyData';
import { Variant } from '@/core/AppText';
import RenderChatItem from '@/components/chatScreen/RenderChatItem';
import { styles } from './styles';
import { chatApi, useGetChatMessagesQuery } from '@/services/apis/chatSlice';
import { useDispatch, useSelector } from 'react-redux';
import CustomeLoader from '@/core/CustomeLoader';
import socketService from '@/services/socket.service';
import { useSocket } from '@/providers/socket-context';
import { current } from '@reduxjs/toolkit';
import { showToast, toastTypes } from '@/utilities/toastConfig';
import { clearUsers } from '@/store/selectUsers';
import { setActiveChatId, setAllMessages, setChatMessages } from '@/store/messagesSlice';
import { RootState } from '@/store/store';
import { KeyboardAwareFlatList } from 'react-native-keyboard-aware-scroll-view';

// ---------- Types ----------
type RootStackParamList = {
    ChatScreen: {
        isRequest?: boolean;
        item?: ChatData;
        data?: Message[];
    };
    TabSettings: undefined;
};

interface ChatScreenProps {
    reply2?: boolean;
}

interface ChatData {
    id?: string;
    chatId?: string;
    [key: string]: any;
}

interface Message {
    id: string | number;
    chatType?: string;
    [key: string]: any;
}

interface UserInfo {
    id?: string;
    [key: string]: any;
}

// ---------- Constants ----------
const screenWidth = Dimensions.get('window').width;
const swipeThreshold = screenWidth * 0.02;

// ---------- Component ----------
const ChatScreen: React.FC<ChatScreenProps> = ({ reply2 }) => {
    const route = useRoute<RouteProp<RootStackParamList, 'ChatScreen'>>();
    const navigation = useNavigation<any>();
    const dispatch = useDispatch();
    const { isConnected } = useSocket();
    const flatListRef = useRef<any>(null);
    const userInfo = useSelector((state: any) => state.auth.userInfo);
    const keyboardVerticalOffset = Platform.OS === 'ios' ? hp(8) : 0;
    const chatData = route.params?.item ?? null;
    const [localMessages, setLocalMessages] = useState([]);
    const [page, setPage] = useState(1);
    const limit = 20;

    const { data, isLoading, isFetching } = useGetChatMessagesQuery({
        chatId: chatData?._id ?? '',
        userId: userInfo?.id ?? '',
        page,
        limit,
    }, {
        refetchOnMountOrArgChange: true,
    });
    useEffect(() => {
        dispatch(setActiveChatId(chatData?._id));
      
        if (data?.data) {
          dispatch(setAllMessages(data?.data));
        }
      
        // cleanup runs on unmount
        return () => {
          dispatch(setActiveChatId(null));
        };
      }, [data, chatData?._id, dispatch]);
    const chatMessages = useSelector((state: RootState) =>
        state.chat.messages.filter(m => m.chatId === chatData?._id)
    );
    const [swipedMessageId, setSwipedMessageId] = useState<string | number | null>(null);
    const [swipedMessage, setSwipedMessage] = useState<Message | null>(null);
    useEffect(() => {
        if (data?.data?.messages) {
            setLocalMessages(data.data.messages)
        }
    }, [data]);

    const swipeableRefs = useRef<Record<string | number, Swipeable | null>>({});
    const mediaSheetRef = useRef<any>(null);
    const messageInfoRef = useRef<any>(null);

    const [messages, setMessages] = useState<Message[]>(route.params?.data || DummyMessages);
    const [filesToUpload, setFilesToUpload] = useState<boolean>(false);

    const hadleMessges = async (messages: Message[]) => {
        setMessages([...messages].reverse());
    };
    useEffect(() => {
        if (!isConnected) return;
        socketService.onMessageReceived((data) => {
            // console.log("📨 New message received:", data);
            dispatch(
                chatApi.util.updateQueryData(
                    "getChatMessages",
                    {
                        chatId: chatData?._id ?? "",
                        userId: userInfo?.id ?? "",
                    },
                    (draft) => {
                        if (!draft.data?.messages) {
                            draft.data = { ...draft.data, messages: [] };
                        }
                        const exists = draft.data.messages.find(
                            (msg) => msg._id === data.message._id
                        );

                        if (exists) return;

                        draft.data.messages.push(data.message);
                    }
                )
            );
        });



        socketService.onMessageEdited((data) => {
            console.log('✏️ Message edited:', data);
            setMessages(prev => prev.map(msg =>
                msg._id === data.messageId
                    ? { ...msg, content: data.newContent, isEdited: true, editedAt: data.editedAt }
                    : msg
            ));
        });

        socketService.onMessageDeleted((data) => {
            console.log('🗑️ Message deleted:', data);
            setMessages(prev => prev.filter(msg => msg._id !== data.messageId));
        });
        socketService.onChatReadConfirmed((data) => {
            console.log('️ 👀 Message read:', data);

        });
        socketService.onMessageRead((data) => {
            console.log('️ 👀 Message read111:', data);

        });
        socketService.onMessageDelivered((data) => {
            console.log('️ 👀 Message delivered:', data);

        });

        handleMarkChatAsRead();

        socketService.onUserTyping((data) => {
            // console.log('⌨️ User typing:', data);
            if (data.userId !== userInfo?.id) {
                // setTypingUsers(prev => {
                //   if (data.isTyping) {
                //     return prev.includes(data.username) ? prev : [...prev, data.username];
                //   } else {
                //     return prev.filter(user => user !== data.username);
                //   }
                // });
            }
        });

        // Listen for user joined
        socketService.onUserJoined((data) => {
            // console.log('👋 User joined:', data);
            if (data.userId !== userInfo?.id) {
                // setOnlineUsers(prev => [...prev, data.username]);
            }
        });


        socketService.onUserLeft((data) => {
            // console.log('👋 User left:', data);
            if (data.userId !== userInfo?.id) {
                // setOnlineUsers(prev => prev.filter(user => user !== data.username));
            }
        });


        socketService.onError((data) => {
            console.error('❌ Socket error:', data.message);
            showToast(data.message, 'Error', toastTypes.error);
        });

        return () => {
            socketService.removeAllListeners();
        };
    }, [isConnected]);
    const handleMarkChatAsRead = () => {
        let data = {
            chatId: chatData?._id,
            userId: userInfo?.id
        }
        socketService.markChatAsRead(data);
    }
    const handleSendMessage = async (attachments: any, content: any, mediaType: any, sId: string) => {
        setFilesToUpload(true);
        const messageOptions = {
            messageType: mediaType,
            contentType: mediaType,
            replyTo: swipedMessage?._id ? swipedMessage._id : undefined,
            attachments
        };
        setFilesToUpload(false);
        socketService.sendMessage(
            chatData?._id,
            content || `Sent ${attachments.length} file${attachments.length > 1 ? 's' : ''}`,
            messageOptions,
            sId
        );

    };

    const handleSwipe = (messageId: string | number, message: Message) => {
        if (swipedMessageId && swipeableRefs.current[swipedMessageId]) {
            swipeableRefs.current[swipedMessageId]?.close();
        }
        setSwipedMessageId(messageId);
        setSwipedMessage(message);

    };

    const renderLeftActions = () => (
        <View style={styles.leftAction}>
            <AppText style={styles.actionText}> </AppText>
        </View>
    );

    return (
        <AppWrapper backgroundColor={colors.white}>
            {/* <KeyboardAvoidingView behavior="padding"
                keyboardVerticalOffset={keyboardVerticalOffset}
                onMagicTap={Keyboard.dismiss}
                style={{ flex: 1 }}> */}
            <ChatHeader data={chatData} onPressVideo={() => messageInfoRef.current?.open()} />
            <View style={styles.chatContainer}>
                {isLoading ? <CustomeLoader /> :
                    <View style={styles.messagesContainer}>
                        {/* <FlatList
                                ref={flatListRef}
                                data={chatMessages}
                                renderItem={({ item }) =>
                                    <Swipeable
                                        ref={(ref) => (swipeableRefs.current[item.id] = ref)}
                                        renderLeftActions={renderLeftActions}
                                        onSwipeableWillOpen={() => handleSwipe(item.id, item)}
                                        leftThreshold={swipeThreshold}
                                    >

                                        <RenderChatItem item={item} />
                                    </Swipeable>
                                }
                                keyExtractor={(item) => item?.id?.toString()}
                                showsVerticalScrollIndicator={false}
                                onContentSizeChange={(contentWidth, contentHeight) => {
                                    flatListRef.current?.scrollToOffset({ offset: contentHeight, animated: true, });
                                }}
                            /> */}
                        <FlatList
                            ref={flatListRef}
                            data={chatMessages}
                            renderItem={({ item }) =>
                                <Swipeable
                                    ref={(ref: any) => (swipeableRefs.current[item.id] = ref)}
                                    renderLeftActions={renderLeftActions}
                                    onSwipeableWillOpen={() => handleSwipe(item.id, item)}
                                    leftThreshold={swipeThreshold}
                                >

                                    <RenderChatItem members={chatData?.members} item={item} />
                                </Swipeable>
                            }
                            keyExtractor={(item) => item?.id?.toString()}
                            showsVerticalScrollIndicator={false}
                            onContentSizeChange={() => {
                                flatListRef.current?.scrollToOffset({
                                  offset: 0, 
                                  animated: true,
                                });
                              }}
                            inverted 
                            ListFooterComponent={
                                isFetching && page > 1 ? (
                                    <ActivityIndicator style={{ marginVertical: 10 }} size="small" color={colors.primary} />
                                ) : null
                            }
                            onEndReached={() => {
                                console.log(isFetching, page, data?.pages, "Fetching older messages...");
                                if (!isFetching && page < (data?.pagination?.pages ?? 1)) {
                                    console.log("Fetching older messages...");
                                    setPage(prev => prev + 1);
                                }
                            }}
                            onEndReachedThreshold={0.2}
                        />

                    </View>

                }
                {swipedMessage && (
                    <ReplyCard
                        username={'name'}
                        message={swipedMessage}
                        onClose={() => handleSwipe(swipedMessageId as string | number, null as any)}
                    />
                )}

                <View style={[styles.senderContainer, { backgroundColor: colors.white }]}>
                    <ChatSenderComp
                        onPressAddIcon={() => mediaSheetRef.current?.open()}
                        chatId={chatData?._id}
                        setLocalMessages={setLocalMessages}
                        replyTo={swipedMessage}
                        closeReply={() => handleSwipe(swipedMessageId as string | number, null as any)}
                        handleSendCameraImage={handleSendMessage}
                    />
                </View>
            </View>

            {/* Chat Action Sheet */}

            <RbSheetComponet
                ref={mediaSheetRef}
                height={hp(24)}
                bgColor={colors.grayBg}

                children={
                    <ChatActionSheet
                        ref={mediaSheetRef}
                        data={mediaOptions}
                        handleSendData={handleSendMessage}
                        onClose={() => mediaSheetRef.current?.close()}
                        setLocalMessages={setLocalMessages}
                        chatId={chatData?._id}
                        closeReply={() => handleSwipe(swipedMessageId as string | number, null as any)}
                    />}
            />
            <RbSheetComponet
                ref={messageInfoRef}
                height={hp(95)}
                bgColor={colors.grayBg}
                children={<MessageInfo ref={messageInfoRef} item={''} />}
            />
            {/* </KeyboardAvoidingView> */}
        </AppWrapper>
    );
};


export default ChatScreen;
