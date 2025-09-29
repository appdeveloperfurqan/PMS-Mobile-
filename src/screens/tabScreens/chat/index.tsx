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
import { DrawerActions, NavigationProp, useFocusEffect, useNavigation } from "@react-navigation/native"
import { screenNames } from "@/navigation/screenNames"
import { RootStackParamList } from "@/navigation/types"
import { useDispatch, useSelector } from "react-redux"
import { clearUsers } from "@/store/selectUsers"
import AddButton from "@/components/AddButton"
import { BarIcon } from "@/assets/svg"

const Chat: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>()
  const createChatRef = React.useRef<any>(null)
  const userInfo = useSelector((state: any) => state.auth.userInfo)
  const dispatch = useDispatch()

  const handleDrawerOpen = () => navigation.dispatch(DrawerActions.openDrawer())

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
        <AppHeader title="Chat"
          leftIcon={
            <Pressable onPress={handleDrawerOpen}>
              <BarIcon height={wp(6)} width={wp(6)} />
            </Pressable>
          }
        // leftIcon={
        // userInfo?.role === 'admin' &&
        // <Pressable onPress={() => navigation.navigate(screenNames.ADD_PROJECT_CHAT)} >
        //   <VectorIcons
        //     name={iconLibName.MaterialIcons}
        //     iconName="add-circle-outline" size={wp(7)}
        //     color={colors.primary} />
        // </Pressable>
        // } 
        />
        <TabsView style={{ marginTop: hp(2), }} width={92} tabs={tabs} />
        <RbSheetComponet
          height={hp(88)}
          bgColor={colors.grayBg}
          ref={createChatRef}
        >
          <CreateChatSheet onCLose={() => createChatRef.current?.close()} />
        </RbSheetComponet>

      </View>

      {(userInfo?.role === 'admin' || userInfo?.role === 'pm') && <AddButton onPress={() => navigation.navigate(screenNames.ADD_PROJECT_CHAT)} />}

    </AppWrapper>
  )
}

export default Chat

const styles = StyleSheet.create({})
