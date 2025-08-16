import React, { ReactNode } from "react"
import { StatusBar, SafeAreaView, View, StatusBarStyle } from "react-native"
import { colors } from "@/theme"

interface AppWrapperProps {
  children: ReactNode
  color?: string
  statusBarColor?: string
  withoutStatusBar?: boolean
}

const AppWrapper: React.FC<AppWrapperProps> = ({
  children,
  color = colors.grayBg,
  statusBarColor = colors.grayBg,
  withoutStatusBar = false,
}) => {
  return (
    <>
      {!withoutStatusBar ? (
        <>
          <SafeAreaView style={{ flex: 0, backgroundColor: statusBarColor }} />
          <SafeAreaView
            style={{
              flex: 1,
              backgroundColor: color,
            }}
          >
            <StatusBar barStyle={"dark-content" as StatusBarStyle} backgroundColor={statusBarColor} />
            {children}
          </SafeAreaView>
        </>
      ) : (
        <>
          <View
            style={{
              flex: 1,
              backgroundColor: color,
            }}
          >
            <StatusBar barStyle={"dark-content" as StatusBarStyle} backgroundColor={statusBarColor} />
            {children}
          </View>
        </>
      )}
    </>
  )
}

export default AppWrapper
