import React, { useState, useRef, useEffect } from 'react';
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
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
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
import { useGetChatByIdQuery, useGetChatMessagesQuery } from '@/services/apis/chatSlice';
import { useSelector } from 'react-redux';
import CustomeLoader from '@/core/CustomeLoader';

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
    const userInfo = useSelector((state: any) => state.auth.userInfo);
    const keyboardVerticalOffset = Platform.OS === 'ios' ? hp(8) : 0;
    const chatData = route.params?.item ?? null;
    const isRequest = route.params?.isRequest;
    const { data, isLoading, error } = useGetChatMessagesQuery({
        chatId: chatData?._id ?? '',
        userId: userInfo?.id ?? '',
    }, {
        refetchOnMountOrArgChange: true,
    });
    console.log('chatData:::::::2323', data?.data?.messages);
    const [chatId, setChatId] = useState<string | undefined>(chatData?.chatId);
    const [swipedMessageId, setSwipedMessageId] = useState<string | number | null>(null);
    const [swipedMessage, setSwipedMessage] = useState<Message | null>(null);

    const swipeableRefs = useRef<Record<string | number, Swipeable | null>>({});
    const mediaSheetRef = useRef<any>(null);
    const locationSheetRef = useRef<any>(null);
    const PaidSheetRef = useRef<any>(null);
    const messageInfoRef = useRef<any>(null);

    const [messages, setMessages] = useState<Message[]>(route.params?.data || DummyMessages);
    const [showTabsModal, setShowTabsModal] = useState(false);
    const [tabsModalPosition, setTabsModalPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
    const [lockedTab, setLockedTab] = useState(false);
    const [activeTab, setActiveTab] = useState('channel');
    const [filesToUpload, setFilesToUpload] = useState<boolean>(false);

    const [iosProps] = useState(
        Platform.OS === 'ios'
            ? {
                behavior: 'padding' as const,
            }
            : {}
    );

    const handleLongPress = (item: any, position: { x: number; y: number }) => {
        setTabsModalPosition(position);
        setTimeout(() => {
            setShowTabsModal(true);
        }, 100);
    };

    //   const handleChatId = async () => {
    //     if (userInfo?.id && chatData?.id) {
    //       // const id = await getExistingChatId(userInfo?.id, chatData?.id);
    //       const id = chatData?.chatId; // placeholder
    //       setChatId(id);
    //     }
    //   };

    const hadleMessges = async (messages: Message[]) => {
        setMessages([...messages].reverse());
    };

    const handlePresstab = (item: any) => {
        if (item.lock) {
            setLockedTab(true);
            setActiveTab(item.name);
        } else {
            setLockedTab(false);
            setActiveTab(item.name);
        }
    };

    const handleSendMessage = async (mediaType: string, mediaData: any, msg: string) => {
        mediaSheetRef.current?.close();
        setFilesToUpload(true);
        if (mediaType) {
            // const getID = await sendMessage(userInfo?.id, chatData?.id, msg, chatData?.chatId, mediaData, mediaType);
            // setChatId(getID);
        }
        setFilesToUpload(false);
        console.log('in main screen', mediaType, mediaData);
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

    const messageProps = {};

    const handlePresstabsSettings = () => {
        setShowTabsModal(false);
        navigation.navigate('TabSettings');
    };

    return (
        <AppWrapper color={colors.white} statusBarColor={colors.white}>
            <KeyboardAvoidingView behavior="padding"
                keyboardVerticalOffset={keyboardVerticalOffset}
                onMagicTap={Keyboard.dismiss}
                style={{ flex: 1 }}>
                <ChatHeader data={chatData} onPressVideo={() => messageInfoRef.current?.open()} />
                <View style={styles.chatContainer}>
                    {isLoading ? <CustomeLoader /> :
                        <View style={styles.messagesContainer}>
                            <FlatList
                                data={data?.data?.messages}
                                renderItem={({ item }) =>
                                    <Swipeable
                                        ref={(ref) => (swipeableRefs.current[item.id] = ref)} // Assign ref for each message
                                        renderLeftActions={renderLeftActions} // Render custom left swipe action
                                        onSwipeableWillOpen={() => handleSwipe(item.id, item)} // Handle swipe and log message details
                                        leftThreshold={swipeThreshold} // Set swipe threshold
                                    >

                                        <RenderChatItem item={item} />
                                    </Swipeable>
                                }
                                keyExtractor={(item) => item?.id?.toString()}
                                showsVerticalScrollIndicator={false}
                                inverted
                            />

                            {filesToUpload && (
                                <View
                                    style={{
                                        marginVertical: 10,
                                        ...globalStyles.rowCenter,
                                        justifyContent: 'flex-end',
                                    }}
                                >
                                    <AppText variant={Variant.caption}>uploading file </AppText>
                                    <ActivityIndicator size="small" color="#fff" />
                                </View>
                            )}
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
                            setMessages={setMessages}
                            onPressAddIcon={() => mediaSheetRef.current?.open()}
                            userInfo={userInfo}
                            chatData={chatData}
                            setChatId={setChatId}
                            onPressPaid={() => PaidSheetRef.current?.open()}
                        />
                    </View>
                </View>

                {/* Chat Action Sheet */}

                <RbSheetComponet
                    ref={mediaSheetRef}
                    height={hp(24)}
                    bgColor={colors.grayBg}

                    children={<ChatActionSheet ref={mediaSheetRef} data={mediaOptions} handleSendData={handleSendMessage} />}
                />
                <RbSheetComponet
                    ref={messageInfoRef}
                    height={hp(95)}
                    bgColor={colors.grayBg}

                    children={<MessageInfo ref={messageInfoRef} item={''} />}
                />
            </KeyboardAvoidingView>
        </AppWrapper>
    );
};


export default ChatScreen;
