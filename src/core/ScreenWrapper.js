import React, { memo } from 'react'
import { View, StyleSheet, StatusBar, SafeAreaView } from 'react-native'
import { colors, hp } from '@/theme'

const ScreenWrapper = ({
  children,
  backgroundColor = colors.white,
  style = {},
  statusBarColor = 'dark-content',
  withoutStatusBar = false,
}) => {
  const Wrapper = withoutStatusBar ? View : SafeAreaView

  return (
    <Wrapper style={[styles.wrapper, { backgroundColor }]}>
      {withoutStatusBar ? (
        <StatusBar  />
      ) : (
        <StatusBar
          barStyle={statusBarColor}
          backgroundColor={backgroundColor}
        />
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
