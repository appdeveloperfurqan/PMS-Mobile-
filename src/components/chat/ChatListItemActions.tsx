import React from "react"
import { View, StyleSheet, TouchableWithoutFeedback, ViewStyle } from "react-native"
import { LogoutIcon, MoveSvg, MuteSvg } from "@/assets/svg"
import { colors, hp } from "@/theme"
import { isIOS } from "@/utilities/helperFunctions"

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
          <LogoutIcon height={hp(3)} width={hp(3)} />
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
    height: isIOS ? hp(11.2) : hp(11.9),
    justifyContent: "flex-end",
    backgroundColor: colors.gray,
    borderRadius: 15,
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
