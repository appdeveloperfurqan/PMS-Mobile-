import { PermissionsAndroid, PermissionStatus } from "react-native"
import { isIOS } from "react-native-elements/dist/helpers"

export const requestRecordingPermission = async (): Promise<void> => {
    if (!isIOS) {
        try {
            const granted: PermissionStatus =
                await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
                    {
                        title: "Audio Recording Permission",
                        message: "App needs access to your microphone for audio recording.",
                        buttonNeutral: "Ask Me Later",
                        buttonNegative: "Cancel",
                        buttonPositive: "OK",
                    }
                )

            if (granted === PermissionsAndroid.RESULTS.GRANTED) {
                console.log("Recording permission granted")
            } else {
                console.log("Recording permission denied")
            }
        } catch (error: unknown) {
            if (error instanceof Error) {
                console.error("Error requesting recording permission:", error.message)
            } else {
                console.error("Unknown error requesting recording permission:", error)
            }
        }
    }
}
