import { PermissionsAndroid, Platform } from "react-native"
import messaging from '@react-native-firebase/messaging'

export const androidNotificationPermission = async () => {
    if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
        )
        return granted === PermissionsAndroid.RESULTS.GRANTED
    }
    return true
}

export const requestUserPermission = async () => {
    const authStatus = await messaging().requestPermission()
    const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL

    if (enabled) {
        console.log('FCM Permission granted')
        getFcmToken()
    } else {
        console.log('FCM Permission denied')
    }
}