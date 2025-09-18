import React from "react"
import { View, StyleSheet, TouchableWithoutFeedback, ViewStyle } from "react-native"
import { MoveSvg, MuteSvg } from "@/assets/svg"
import { colors, hp } from "@/theme"

interface ChatListItemActionsProps {
  onPress: () => void
  type?: string
  onPressPin?: () => void
  pinned?: boolean
}

const ChatListItemActions: React.FC<ChatListItemActionsProps> = ({
  onPress,
  type,
  onPressPin,
  pinned
}) => {
  return (
    <View style={styles.container}>
      <TouchableWithoutFeedback onPress={onPress}>
        <View style={styles.itemMute}>
          <MuteSvg />
        </View>
      </TouchableWithoutFeedback>
      {/* Uncomment if you want type-based conditional rendering */}
      {/* {type === conversationTypes.private && ( */}
      <TouchableWithoutFeedback onPress={onPress}>
        <View style={styles.itemOther}>
          <MoveSvg />
        </View>
      </TouchableWithoutFeedback>
    </View>
  )
}

const styles = StyleSheet.create<{
  container: ViewStyle
  itemMute: ViewStyle
  itemOther: ViewStyle
}>({
  container: {
    flexDirection: "row",
    height: hp(12.2),
    justifyContent: "flex-end",
    backgroundColor: colors.gray,
    borderRadius: 11,
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
    overflow: "hidden"
  },
  itemMute: {
    backgroundColor: "#666666",
    width: 70,
    justifyContent: "center",
    alignItems: "center"
  },
  itemOther: {
    backgroundColor: "#2C4957",
    width: 70,
    justifyContent: "center",
    alignItems: "center"
  }
})

export default ChatListItemActions
