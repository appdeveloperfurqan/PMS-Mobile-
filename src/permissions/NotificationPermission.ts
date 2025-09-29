import { PermissionsAndroid, Platform } from "react-native";
import messaging, { FirebaseMessagingTypes } from "@react-native-firebase/messaging";

/**
 * Request Android 13+ notification permission
 */
export const androidNotificationPermission = async (): Promise<boolean> => {
  if (Platform.OS === "android") {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
    );
    return granted === PermissionsAndroid.RESULTS.GRANTED;
  }
  return true; // iOS handles this via FCM's requestPermission
};

/**
 * Request Firebase Cloud Messaging user permission
 */
export const requestUserPermission = async (): Promise<void> => {
  const authStatus: FirebaseMessagingTypes.AuthorizationStatus =
    await messaging().requestPermission();

  const enabled =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL;

  if (enabled) {
    console.log("FCM Permission granted");
    getFcmToken();
  } else {
    console.log("FCM Permission denied");
  }
};

/**
 * Get FCM Token (helper function)
 */
const getFcmToken = async (): Promise<void> => {
  try {
    const token = await messaging().getToken();
    if (token) {
      console.log("FCM Token:", token);
      // TODO: Save or send token to your backend here
    } else {
      console.log("Failed to get FCM token");
    }
  } catch (error) {
    console.error("Error fetching FCM token:", error);
  }
};
