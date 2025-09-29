import { PermissionsAndroid, Platform } from "react-native";
import { request, PERMISSIONS, RESULTS, check, PermissionStatus } from "react-native-permissions";

/**
 * Check if camera permission is granted
 */
export const checkCameraPermissions = async (): Promise<boolean> => {
  if (Platform.OS === "android") {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.CAMERA
    );
    return granted === PermissionsAndroid.RESULTS.GRANTED;
  } else {
    const status: PermissionStatus = await check(PERMISSIONS.IOS.CAMERA);

    if (status === RESULTS.GRANTED) {
      return true;
    } else if (status === RESULTS.DENIED) {
      const requestStatus: PermissionStatus = await request(PERMISSIONS.IOS.CAMERA);
      return requestStatus === RESULTS.GRANTED;
    }
    return false;
  }
};

/**
 * Explicitly request camera permission
 */
export const requestCameraPermission = async (): Promise<boolean> => {
  if (Platform.OS === "android") {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA
      );

      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        console.log("Camera Permission Granted");
        return true;
      } else {
        console.log("Camera Permission Denied");
        return false;
      }
    } catch (err) {
      console.warn(err);
      return false;
    }
  } else {
    const result: PermissionStatus = await request(PERMISSIONS.IOS.CAMERA);

    if (result === RESULTS.GRANTED) {
      console.log("Camera Permission Granted");
      return true;
    } else {
      console.log("Camera Permission Denied");
      return false;
    }
  }
};
