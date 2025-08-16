import { StyleSheet, View } from "react-native"
import React from "react"
import TabsView, { TabItem } from "@/components/TabsView"
import AppWrapper from "@/core/AppWrapper"

const Chat: React.FC = () => {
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
      component: () => <View />,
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
      <TabsView width={92} tabs={tabs} />
    </AppWrapper>
  )
}

export default Chat

const styles = StyleSheet.create({})
