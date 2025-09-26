import React, { useEffect, useState } from "react";
import { FlatList, View, ListRenderItemInfo, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import AppSearch from "@/components/AppSearch";
import RenderSwipeableItem from "@/components/chat/RenderSwipeableItem";
import { DummyMessages, DummyPdfMessages, DummyVideoMessage, DummyVoiceMessages } from "@/utilities/dummyData";
import ChatListItemActions from "@/components/chat/ChatListItemActions";
import { hp } from "@/theme";
import { screenNames } from "@/navigation/screenNames";
import { useGetChatListsQuery } from "@/services/apis/chatSlice";
import CustomeLoader from "@/core/CustomeLoader";
import { useSocket } from "@/providers/socket-context";
import { styles } from "./styles";

interface ChatItem {
  chatId: string;
  chatUserId: string;
  type: string;
  pin?: boolean;
  [key: string]: any;
}

const ChatList: React.FC = () => {
  const navigation = useNavigation<any>()
  const [search, setSearch] = useState<string>("")
  const [page, setPage] = useState<number>(1)
  const [chatData, setChatData] = useState<ChatItem[]>([])
  const [refreshing, setRefreshing] = useState(false)

  const { getSocket } = useSocket()

  const { data, isFetching, isLoading, refetch } = useGetChatListsQuery(
    { page, limit: 10 },
    { refetchOnMountOrArgChange: true }
  )

  const togglePinConversation = (chatId: string) => {
    const chat = chatData.find(c => c._id === chatId)
    if (!chat) return

    const isPinned = !!chat.pinnedAtForRequester
    const shouldPin = !isPinned

    getSocket()?.emit("pin-chat", { chatId, pin: shouldPin })

    if (shouldPin) {
      setChatData(prev => {
        const target = prev.find(c => c._id === chatId)
        if (!target) return prev

        const updatedTarget = { ...target, pinnedAtForRequester: new Date().toISOString() }
        const rest = prev.filter(c => c._id !== chatId)

        return [updatedTarget, ...rest]
      })
    }
  }

  const handleDelete = (chat_id: string) => {
    setChatData((prev) => prev.filter((item) => item._id !== chat_id))
  }

  const handleRefresh = async () => {
    setRefreshing(true)
    setPage(1)
    await refetch()
    setRefreshing(false)
  }

  const handleLoadMore = () => {
    if (isFetching) return
    if (!data?.pagination) return
    if (page < data.pagination.pages) {
      setPage((prev) => prev + 1)
    }
  }

  useEffect(() => {
    const socket = getSocket()
    if (!socket) return

    const handlePinUpdated = ({ chatId, pin, pinnedAt }: any) => {
      if (pin) {
        setChatData(prev => {
          const target = prev.find(c => c._id === chatId)
          if (!target) return prev

          const updatedTarget = { ...target, pinnedAtForRequester: pinnedAt }
          const rest = prev.filter(c => c._id !== chatId)

          return [updatedTarget, ...rest]
        })
      } else {
        setPage(1)
        setChatData([])
        refetch()
      }
    }

    socket.on("pin-updated", handlePinUpdated)
    return () => {
      socket.off("pin-updated", handlePinUpdated)
    }
  }, [getSocket, refetch])


  useEffect(() => {
    if (!data?.data) return

    setChatData(prev => {
      const merged = page === 1 ? data.data : [...prev, ...data.data]

      const unique = Array.from(new Map(merged.map((item: ChatItem) => [item._id, item])).values())

      return unique
    })
  }, [data, page])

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
          data={chatData}
          renderItem={renderItem}
          keyExtractor={(item) => item._id}
          showsVerticalScrollIndicator={false}
          onEndReached={handleLoadMore}
          contentContainerStyle={{
            gap: hp(1),
            paddingBottom: hp(2)
          }}
          onEndReachedThreshold={0.5}
          refreshing={refreshing || isFetching}
          onRefresh={handleRefresh}
          ListFooterComponent={
            isFetching && page > 1 ? (
              <ActivityIndicator style={{ margin: 16 }} />
            ) : null
          }
        />
      )}
    </View>
  )
}

export default ChatList