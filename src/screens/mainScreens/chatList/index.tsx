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
  const { getSocket } = useSocket();

  const { data, isFetching, refetch, isLoading } = useGetChatListsQuery(
    { page, limit: 10 },
    { refetchOnMountOrArgChange: true }
  );

  useEffect(() => {
    if (!data?.data) return;

    if (page === 1) {
      setChatData(data.data)
    } else {
      setChatData((prev) => [...prev, ...data.data])
    }

    setTotalPages(data?.meta?.totalPages || 1)
    setRefreshing(false)
  }, [data, page])

  const togglePinConversation = (chatId: string) => {
    const chat = chatData.find((c) => c._id === chatId)
    if (!chat) return

    const isPinned = !!chat.pinnedAtForRequester
    const shouldPin = !isPinned
    getSocket()?.emit("pin-chat", { chatId, pin: shouldPin })
  }

  const handleDelete = (chat_id: string) => {
    setChatData((prev) => prev.filter((item) => item._id !== chat_id));
  };

  const handleLoadMore = () => {
    if (!isFetching && page < totalPages) {
      setPage((prev) => prev + 1);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true)
    setPage(1)
  }

  useEffect(() => {
    const socket = getSocket()
    if (!socket) return

    const handlePinUpdated = ({ chatId, pin, pinnedAt }: any) => {
      if (pin) {
        setChatData((prev) => {
          const updated = prev.map((item) =>
            item._id === chatId
              ? { ...item, pinnedAtForRequester: pinnedAt }
              : item
          )

          return [
            ...updated
              .filter((c) => !!c.pinnedAtForRequester)
              .sort(
                (a, b) =>
                  new Date(b.pinnedAtForRequester!).getTime() -
                  new Date(a.pinnedAtForRequester!).getTime()
              ),
            ...updated.filter((c) => !c.pinnedAtForRequester),
          ]
        })
      } else {
        refetch()
      }
    }

    socket.on("pin-updated", handlePinUpdated)
    return () => {
      socket.off("pin-updated", handlePinUpdated)
    }
  }, [getSocket, refetch])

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
      renderRightActions={() => <ChatListItemActions onPress={() => { }} />}
    />
  )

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
          data={chatData}
          renderItem={renderItem}
          keyExtractor={(item) => item._id}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.7}
          refreshing={refreshing}
          onRefresh={handleRefresh}
          ListFooterComponent={
            isFetching && page > 1 ? <CustomeLoader /> : null
          }
        />
      )}
    </View>
  );
};


export default ChatList;
