import { Alert, Platform } from "react-native";
import {
  request,
  check,
  openSettings,
  PERMISSIONS,
  RESULTS,
  Permission,
  PermissionStatus,
} from "react-native-permissions";
import { isIOS } from "../utilities/helperFunctions";

/**
 * Show an alert when permission is denied or blocked
 */
const handlePermissionDenied = async (): Promise<void> => {
  Alert.alert(
    "Permission Required",
    "This permission is necessary for the app to function correctly. Please enable it in settings.",
    [
      { text: "Cancel", style: "cancel" },
      { text: "OK", onPress: async () => await openSettings() },
    ]
  );
};

/**
 * Request storage (photos/media) permission
 */
export const requestStoragePermission = async (): Promise<boolean> => {
  let permission: Permission;

  if (Platform.OS === "ios") {
    permission = PERMISSIONS.IOS.PHOTO_LIBRARY;
  } else {
    if (Platform.Version as number >= 33) {
      // ✅ Android 13+ (API 33)
      permission = PERMISSIONS.ANDROID.READ_MEDIA_IMAGES;
    } else {
      // ✅ Android 12 and below
      permission = PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE;
    }
  }

  try {
    const status: PermissionStatus = await check(permission);
    console.log("Storage permission status:", status);

    if (status === RESULTS.GRANTED) {
      console.log("Storage Permission Already Granted");
      return true;
    }

    const result: PermissionStatus = await request(permission);
    console.log("Storage permission request result:", result);

    if (result === RESULTS.BLOCKED) {
      console.log("Permission is blocked, opening settings...");
      Alert.alert(
        "Permission Required",
        "Please enable storage permission from app settings to access your gallery.",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Open Settings", onPress: () => openSettings() },
        ]
      );
      return false;
    } else if (result === RESULTS.GRANTED) {
      console.log("Storage Permission Granted");
      return true;
    } else {
      await handlePermissionDenied();
      return false;
    }
  } catch (error) {
    console.warn("Error requesting storage permission:", error);
    return false;
  }
};

/**
 * Request camera permission
 */
export const requestCameraPermission = async (): Promise<boolean> => {
  const permission: Permission = isIOS ? PERMISSIONS.IOS.CAMERA : PERMISSIONS.ANDROID.CAMERA;

  try {
    const status: PermissionStatus = await check(permission);
    if (status === RESULTS.GRANTED) {
      console.log("Camera Permission Already Granted");
      return true;
    }

    const result: PermissionStatus = await request(permission);
    if (result === RESULTS.GRANTED) {
      console.log("Camera Permission Granted");
      return true;
    } else {
      await handlePermissionDenied();
      return false;
    }
  } catch (error) {
    console.warn("Error requesting camera permission:", error);
    return false;
  }
};
