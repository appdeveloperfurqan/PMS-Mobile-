import { StyleSheet, View } from "react-native"
import React, { useCallback } from "react"
import TabsView, { TabItem } from "@/components/TabsView"
import AppWrapper from "@/core/AppWrapper"
import ChatList from "@/screens/mainScreens/chatList"
import AppHeader from "@/core/AppHeader"
import { Pressable, RbSheetComponet } from "@/core"
import VectorIcons, { iconLibName } from "@/theme/vectorIcon"
import { colors, hp, wp } from "@/theme"
import CreateChatSheet from "@/components/bottomSheets/CreateChatSheet"
import { useFocusEffect, useNavigation } from "@react-navigation/native"
import { screenNames } from "@/navigation/screenNames"
import { useDispatch, useSelector } from "react-redux"
import { clearUsers } from "@/store/selectUsers"

const Chat: React.FC = () => {
  const navigation = useNavigation()
  const createChatRef = React.useRef<any>(null)
  const userInfo = useSelector((state: any) => state.auth.userInfo)
  const dispatch = useDispatch()
  useFocusEffect(
    useCallback(() => {
      dispatch(clearUsers())
    }, [])
  )
  const tabs: TabItem[] = [
    {
      key: "Unread",
      title: "Unread",
      component: () => <View />,
    },
    {
      key: "Chat",
      dots: true,
      title: "Chat",
      component: () => <ChatList />,
    },
    {
      key: "Groups",
      dots: true,
      title: "Groups",
      component: () => <View />,
    },

  ]

  return (
    <AppWrapper>

      <View style={{ backgroundColor: colors.grayBg, flex: 1 }}>
        <AppHeader title="Chat" leftIcon={
          userInfo?.role === 'admin' &&
          <Pressable onPress={() => navigation.navigate(screenNames.ADD_PROJECT_CHAT)} >
            <VectorIcons
              name={iconLibName.MaterialIcons}
              iconName="add-circle-outline" size={wp(7)}
              color={colors.primary} />
          </Pressable>
        } />
        <TabsView style={{ marginTop: hp(2), }} width={92} tabs={tabs} />
        <RbSheetComponet
          height={hp(88)}
          bgColor={colors.grayBg}
          ref={createChatRef}
        >
          <CreateChatSheet onCLose={() => createChatRef.current?.close()} />
        </RbSheetComponet>

      </View>

    </AppWrapper>
  )
}

export default Chat

const styles = StyleSheet.create({})
