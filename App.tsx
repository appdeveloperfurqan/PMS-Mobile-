import React from 'react'
import { StyleSheet } from 'react-native'
import { NavigationContainer } from '@react-navigation/native'
import Toast from 'react-native-toast-message'
import { Provider } from 'react-redux'
import { store } from '@/store/store'
import NetworkProvider from '@/providers/NetworkProvider'
import { navigationRef } from '@/navigation/navigationRef'
import { AppNavigator } from '@/navigation'
import toastConfig from '@/utilities/toastConfig'
import { OrderTrackingIcon, StoreMismatchModal } from '@/components'
import { SocketProvider } from '@/providers/SocketProvider'

const App = () => {
  return (
    <NetworkProvider>
      {/* <Provider store={store}> */}
        {/* <SocketProvider> */}
          <NavigationContainer ref={navigationRef}>
            <AppNavigator />
            {/* <OrderTrackingIcon /> */}
          </NavigationContainer>
          <Toast config={toastConfig} />
        {/* </SocketProvider> */}
      {/* </Provider> */}
    </NetworkProvider>
  )
}

export default App

const styles = StyleSheet.create({})