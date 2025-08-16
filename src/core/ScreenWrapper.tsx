import React, { ReactNode, memo } from "react"
import {
  View,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  StyleProp,
  ViewStyle,
  StatusBarStyle,
} from "react-native"
import { colors } from "@/theme"

interface ScreenWrapperProps {
  children: ReactNode
  backgroundColor?: string
  style?: StyleProp<ViewStyle>
  statusBarColor?: StatusBarStyle
  withoutStatusBar?: boolean
}

const ScreenWrapper: React.FC<ScreenWrapperProps> = ({
  children,
  backgroundColor = colors.white,
  style = {},
  statusBarColor = "dark-content",
  withoutStatusBar = false,
}) => {
  const Wrapper = withoutStatusBar ? View : SafeAreaView

  return (
    <Wrapper style={[styles.wrapper, { backgroundColor }]}>
      {withoutStatusBar ? (
        <StatusBar />
      ) : (
        <StatusBar barStyle={statusBarColor} backgroundColor={backgroundColor} />
      )}
      <View style={[styles.container, { backgroundColor }, style]}>
        {children}
      </View>
    </Wrapper>
  )
}

export default memo(ScreenWrapper)

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
})
