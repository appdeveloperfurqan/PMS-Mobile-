import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Platform,
  FlatList,
  Dimensions,
  ActivityIndicator,
  KeyboardAvoidingView,
} from "react-native";
import { Swipeable } from "react-native-gesture-handler";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import ChatHeader from "@/components/chatScreen/ChatHeader";
import { AppText, RbSheetComponet } from "@/core";
import ReplyCard from "@/components/chatScreen/ReplyCard";
import ChatSenderComp from "@/components/chatScreen/ChatSenderComp";
import AppWrapper from "@/core/AppWrapper";
import { colors, hp } from "@/theme";
import MessageInfo from "@/components/chatScreen/MessageInfo";
import ChatActionSheet from "@/components/chatScreen/ChatActionSheet";
import { mediaOptions } from "@/utilities/dummyData";
import RenderChatItem from "@/components/chatScreen/RenderChatItem";
import { styles } from "./styles";
import { chatApi, useGetChatMessagesQuery } from "@/services/apis/chatSlice";
import { useDispatch, useSelector } from "react-redux";
import CustomeLoader from "@/core/CustomeLoader";
import { useSocket } from "@/providers/socket-context";
import { showToast, toastTypes } from "@/utilities/toastConfig";
import {
  setActiveChatId,
  setAllMessages,
} from "@/store/messagesSlice";
import { RootState } from "@/store/store";
import { KeyboardAwareFlatList, KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { ChatItem } from "@/navigation/types";

// ---------- Types ----------
type RootStackParamList = {
  ChatScreen: {
    isRequest?: boolean;
    item?: ChatData;
    data?: ChatItem[];
  };
};

interface ChatScreenProps {
  reply2?: boolean;
}

interface ChatData {
  id?: string;
  _id?: string;
  [key: string]: any;
}

// ---------- Constants ----------
const screenWidth = Dimensions.get("window").width;
const swipeThreshold = screenWidth * 0.02;

// ---------- Component ----------
const ChatScreen: React.FC<ChatScreenProps> = ({ reply2 }) => {
  const route = useRoute<RouteProp<RootStackParamList, "ChatScreen">>();
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const { isConnected, sendMessage, markChatAsRead, stopTyping } = useSocket();
  const flatListRef = useRef<any>(null);
  const userInfo = useSelector((state: any) => state.auth.userInfo);
  const chatData = route.params?.item ?? null;

  const [shouldAutoScroll, setShouldAutoScroll] = useState(true);
  const [swipedMessageId, setSwipedMessageId] = useState<string | number | null>(
    null
  );
  const [swipedMessage, setSwipedMessage] = useState<ChatItem | null>(null);

  const [page, setPage] = useState(1);
  const limit = 20;

  const { data, isLoading, isFetching } = useGetChatMessagesQuery(
    {
      chatId: chatData?._id ?? "",
      userId: userInfo?.id ?? "",
      page,
      limit,
    },
    { refetchOnMountOrArgChange: true }
  );

  // store activeChatId + messages
  useEffect(() => {
    dispatch(setActiveChatId(chatData?._id));
    if (data?.data) {
      dispatch(setAllMessages(data?.data));
    }
    return () => {
      dispatch(setActiveChatId(null));
      stopTyping(chatData?._id ?? "");
    };
  }, [data, chatData?._id, dispatch]);

  const chatMessages = useSelector((state: RootState) =>
    state.chat.messages.filter((m) => m.chatId === chatData?._id)
  );

  // Auto scroll when new messages arrive
  useEffect(() => {
    if (shouldAutoScroll && chatMessages.length > 0) {
      flatListRef.current?.scrollToOffset({
        offset: 0, // bottom because inverted
        animated: true,
      });
    }
  }, [chatMessages.length, shouldAutoScroll]);

  // mark chat as read when connected
  useEffect(() => {
    if (isConnected && chatData?._id) {
      markChatAsRead({ chatId: chatData._id, userId: userInfo?.id });
    }
  }, [isConnected, chatData?._id]);

  const handleSendMessage = (
    imageKeys: { name: string; url: string; size: number; type: string; }[],
    payload: any,
    message?: string,
    sid?: string
  ) => {
    const attachments = imageKeys;
    const content = payload;
    const mediaType = message;
    const sId = sid!; // Assert non-null since it's always passed in usage

    flatListRef.current?.scrollToOffset({ offset: 0, animated: true });

    const messageOptions = {
      messageType: mediaType,
      contentType: mediaType,
      replyTo: swipedMessage?._id,
      attachments,
    };

    sendMessage(
      chatData?._id ?? "",
      content || `Sent ${attachments.length} file${attachments.length > 1 ? "s" : ""}`,
      messageOptions,
      sId
    );
  };

  const handleSwipe = (messageId: string | number, message: ChatItem | null) => {
    if (swipedMessageId && swipeableRefs.current[swipedMessageId]) {
      swipeableRefs.current[swipedMessageId]?.close();
    }
    setSwipedMessageId(messageId);
    setSwipedMessage(message);
  };

  const swipeableRefs = useRef<Record<string | number, Swipeable | null>>({});
  const mediaSheetRef = useRef<any>(null);
  const messageInfoRef = useRef<any>(null);

  const renderLeftActions = () => (
    <View style={styles.leftAction}>
      <AppText style={styles.actionText}> </AppText>
    </View>
  );

  return (

    <AppWrapper backgroundColor={colors.white}>
      <ChatHeader
        data={chatData as { name?: any } | undefined}
        onPressVideo={() => messageInfoRef.current?.open()}
      />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={Platform.OS === "ios" ? 70 : 0} // adjust offset as needed
      >
        <View style={styles.chatContainer}>
          {isLoading ? (
            <CustomeLoader />
          ) : (
            <View style={styles.messagesContainer}>
              <FlatList
                ref={flatListRef}
                data={chatMessages}
                renderItem={({ item }) => (
                  <Swipeable
                    ref={(ref: any) => (swipeableRefs.current[item._id] = ref)}
                    renderLeftActions={renderLeftActions}
                    onSwipeableWillOpen={() => handleSwipe(item._id, item)}
                    leftThreshold={swipeThreshold}
                  >
                    <RenderChatItem onReply={() => handleSwipe(item._id, item)} members={chatData?.members} item={item} />
                  </Swipeable>
                )}
                keyExtractor={(item) => item?._id?.toString()}
                showsVerticalScrollIndicator={false}
                inverted
                ListFooterComponent={
                  isFetching && page > 1 ? (
                    <ActivityIndicator
                      style={{ marginVertical: 10 }}
                      size="small"
                      color={colors.primary}
                    />
                  ) : null
                }
                onEndReached={() => {
                  if (!isFetching && page < (data?.pagination?.pages ?? 1)) {
                    setShouldAutoScroll(false);
                    setPage((prev) => prev + 1);
                  }
                }}
                onEndReachedThreshold={0.2}
              />
            </View>
          )}

          {swipedMessage && (
            <ReplyCard
              username={swipedMessage?.sender?.name || "Unknown"}
              message={swipedMessage}
              onClose={() => handleSwipe(swipedMessageId as string, null)}
            />
          )}

          <View
            style={[styles.senderContainer, { backgroundColor: colors.white }]}
          >
            <ChatSenderComp
              onPressAddIcon={() => mediaSheetRef.current?.open()}
              chatId={chatData?._id}
              replyTo={swipedMessage || undefined}
              flatListRef={flatListRef}
              closeReply={() => handleSwipe(swipedMessageId as string, null)}
              handleSendCameraImage={handleSendMessage}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
      {/* Action Sheets */}
      <RbSheetComponet
        ref={mediaSheetRef}
        height={hp(24)}
        bgColor={colors.grayBg}
      >
        <ChatActionSheet
          ref={mediaSheetRef}
          data={mediaOptions}
          handleSendData={handleSendMessage}
          onClose={() => mediaSheetRef.current?.close()}
          chatId={chatData?._id}
          closeReply={() => handleSwipe(swipedMessageId as string, null)}
        />
      </RbSheetComponet>

      <RbSheetComponet
        ref={messageInfoRef}
        height={hp(95)}
        bgColor={colors.grayBg}
      >
        <MessageInfo ref={messageInfoRef} item={""} />
      </RbSheetComponet>
    </AppWrapper>
  );
};

export default ChatScreen;
