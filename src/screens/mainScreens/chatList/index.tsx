import React, { useEffect, useState } from "react";
import { FlatList, View, ListRenderItemInfo } from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import AppSearch from "@/components/AppSearch";
import RenderSwipeableItem from "@/components/chat/RenderSwipeableItem";
import {
  DummyMessages,
  DummyPdfMessages,
  DummyVideoMessage,
  DummyVoiceMessages,
} from "@/utilities/dummyData";
import ChatListItemActions from "@/components/chat/ChatListItemActions";
import AppWrapper from "@/core/AppWrapper";
import { RootStackParamList } from "@/navigation/types";
import { hp } from "@/theme";
import { screenNames } from "@/navigation/screenNames";
import { styles } from "./styles";
import { useGetChatListsQuery } from "@/services/apis/chatSlice";
import CustomeLoader from "@/core/CustomeLoader";
import { useSocket } from "@/providers/socket-context";

interface ChatItem {
  chatId: string;
  chatUserId: string;
  type: string;
  pin?: boolean;
  [key: string]: any;
}

const ChatList: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [search, setSearch] = useState<string>("");
  const [chatData, setChatData] = useState<ChatItem[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [refreshing, setRefreshing] = useState(false);
  const { getSocket } = useSocket(); // ✅ get socket from context

  const { data, isFetching, refetch, error, isLoading } = useGetChatListsQuery(
    { page, limit: 10 },
    { refetchOnMountOrArgChange: true }
  );

  // ✅ toggle pin using provider socket
  const togglePinConversation = (chatId: string) => {
    const chat = chatData.find((c) => c._id === chatId);
    if (!chat) return;

    const shouldPin = !chat.pinnedAtForRequester;
    console.log("🔄 togglePinConversation called with:", {
      chatId,
      pin: shouldPin,
    });

    getSocket()?.emit("pin-chat", { chatId, pin: shouldPin });
  };

  const handleDelete = (chat_id: string) => {
    setChatData((prevChatData) =>
      prevChatData.filter((item) => item._id !== chat_id)
    );
  };

  const handleLoadMore = () => {
    if (!isFetching && page < totalPages) {
      setPage((prev) => prev + 1);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    setPage(1);
  };

  const renderItem = ({ item }: ListRenderItemInfo<ChatItem>) => (
    <RenderSwipeableItem
      item={item}
      onPinToggle={togglePinConversation}
      onDelete={handleDelete}
      onPress={() =>
        navigation.navigate(screenNames.CHATSCREEN, {
          item: { ...item, id: item?._id },
          data:
            item.type === "text"
              ? DummyMessages
              : item.type === "video"
              ? DummyVideoMessage
              : item.type === "audio"
              ? DummyVoiceMessages
              : item.type === "pdf"
              ? DummyPdfMessages
              : [],
        })
      }
      renderRightActions={() => <ChatListItemActions onPress={() => {}} />}
    />
  );

  // ✅ Listen to pin updates via provider socket
  useEffect(() => {
    const socket = getSocket();
    if (!socket) return;

    const handlePinUpdated = ({ chatId, pin, pinnedAt }: any) => {
      setChatData((prev) => {
        const updated = prev.map((item) =>
          item._id === chatId
            ? { ...item, pinnedAtForRequester: pin ? pinnedAt : null }
            : item
        );

        return [
          ...updated
            .filter((c) => !!c.pinnedAtForRequester)
            .sort(
              (a, b) =>
                new Date(b.pinnedAtForRequester!).getTime() -
                new Date(a.pinnedAtForRequester!).getTime()
            ),
          ...updated.filter((c) => !c.pinnedAtForRequester),
        ];
      });
    };

    socket.on("pin-updated", handlePinUpdated);

    return () => {
      socket.off("pin-updated", handlePinUpdated);
    };
  }, [getSocket]);

  return (
    <View style={styles.container}>
      <View style={{ marginTop: hp(1.5) }}>
        <AppSearch
          placeholder="Search Chats..."
          search={search}
          setSearch={setSearch}
          button={false}
          style={{ width: "100%" }}
        />
      </View>
      {isLoading ? (
        <CustomeLoader />
      ) : (
        <FlatList
          showsVerticalScrollIndicator={false}
          data={data?.data}
          renderItem={renderItem}
          keyExtractor={(item) => item.chatUserId}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.7}
          ListFooterComponent={
            isFetching && page > 1 ? <CustomeLoader /> : null
          }
        />
      )}
    </View>
  );
};

export default ChatList;
