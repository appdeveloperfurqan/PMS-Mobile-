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
import { showToast, toastTypes } from "@/utilities/toastConfig";
import { ChatItem } from "@/types/types";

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

  const togglePinConversation = (chatId?: string | number) => {
    if (!chatId || typeof chatId !== 'string') return;
    const chat = chatData.find(c => c._id === chatId)
    if (!chat) return

    const isPinned = !!chat.pinnedAtForRequester
    const shouldPin = !isPinned

    // ✅ Check pin limit before pinning
    if (shouldPin) {
      const pinnedCount = chatData.filter(c => !!c.pinnedAtForRequester).length
      if (pinnedCount >= 3) {
        showToast("You can pin up to 3 conversations only.", "error", toastTypes.error)
        return
      }
    }

    getSocket()?.emit("pin-chat", { chatId, pin: shouldPin })

    setChatData(prev => {
      const target = prev.find(c => c._id === chatId)
      if (!target) return prev

      const updatedTarget = {
        ...target,
        pinnedAtForRequester: shouldPin ? new Date().toISOString() : undefined,
      }
      const rest = prev.filter(c => c._id !== chatId)

      // If pinning, bring to top; if unpinning, just put back in list
      return shouldPin ? [updatedTarget, ...rest] : [...rest, updatedTarget]
    })
  }


  const handleDelete = (chat_id?: string | number) => {
    if (!chat_id || typeof chat_id !== 'string') return;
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
        // setPage(1)
        // setChatData([])
        // refetch()
        setChatData(prev => {
          const target = prev.find(c => c._id === chatId)
          if (!target) return prev

          const updatedTarget = { ...target, pinnedAtForRequester: null }
          const rest = prev.filter(c => c._id !== chatId)

          return [...prev]
        })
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

      const unique = Array.from(new Map(merged.map((item: ChatItem) => [item._id, item])).values()) as ChatItem[]

      return unique
    })
  }, [data, page])
  console.log("chatData:::::::::::>>", chatData?.[0]);
  const lastMessage = {
    content: data?.content,
    contentType: data?.contentType,
    createdAt: data?.createdAt,
    id: data?._id,
    sender: data?.sender?._id,
    senderAvatar: data?.sender?.avatar,
    senderName: data?.sender?.name,
    timestamp: data?.createdAt,
    updatedAt: data?.createdAt,
    _id: data?._id,
  }
  const renderItem = ({ item }: ListRenderItemInfo<ChatItem>) => (
    <RenderSwipeableItem
      item={item}
      onPinToggle={togglePinConversation}
      onDelete={handleDelete}
      onPress={() =>
        navigation.navigate(screenNames.CHATSCREEN, {
          item: { ...item, id: item?._id },
        })
      }
      renderRightActions={() => <ChatListItemActions onPress={() => { }} />}
    />
  )
  const sortedChatData = [...chatData].sort((a, b) => {
    if (a.pinnedAtForRequester && b.pinnedAtForRequester) {
      return new Date(b.pinnedAtForRequester).getTime() - new Date(a.pinnedAtForRequester).getTime();
    }
    if (a.pinnedAtForRequester) return -1;
    if (b.pinnedAtForRequester) return 1;
    return new Date(b.lastMessage?.createdAt || '').getTime() - new Date(a.lastMessage?.createdAt || '').getTime();
  });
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
          data={sortedChatData}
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