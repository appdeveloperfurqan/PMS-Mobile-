import { Alert, Platform, Text, View } from "react-native";
import moment from "moment";
import ImagePicker from "react-native-image-crop-picker";
// import DocumentPicker from '@react-native-documents/picker'
import { requestCameraPermission, requestStoragePermission } from "../permissions/MediaPermissions";
import { Home, HomeFocus, Chat, ChatFocus, Projects, ProjectsFocus, Tasks, TasksFocus, Reports, ReportsFocus, User, UserFocus } from '@/assets/svg';
import { showToast, toastTypes } from "./toastConfig";
import { colors, wp } from "@/theme";
import type { JSX } from 'react';

import RNFS from "react-native-fs";
import { Buffer } from "buffer";
import { screenNames } from "@/navigation/screenNames";
import { AppText } from "@/core";
import { Variant } from "@/core/AppText";
import { color } from "react-native-elements/dist/helpers";
import { BASE_URL } from "./var";
import axios from "axios";
import { size } from "lodash";
import { keepLocalCopy, pick, types } from "@react-native-documents/picker";
import ReactNativeBlobUtil from "react-native-blob-util";
import { SubtaskInput, SubtaskOutput } from "@/navigation/types";

export const isIOS: boolean = Platform.OS === "ios";
export const delay = (ms: number) => new Promise((resolve: any) => setTimeout(resolve, ms));

export const emptyFunction = (): void => { };
export function capitalizeFirstLetter(str: string) {
  if (str.length === 0) {
    return "";
  }
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Tab bar icon function
export const getIconTabBarIcon = (
  routeName: string,
  focused: boolean,
  size: number
): JSX.Element => {

  let iconComponent;

  if (routeName === screenNames.HOME) {
    if (focused) {
      iconComponent = <HomeFocus height={size} width={size} />;
    } else {
      iconComponent = <Home height={size - 3} width={size - 3} />;
    }
  } else if (routeName === screenNames.CHAT) {
    if (focused) {
      iconComponent = <ChatFocus height={size} width={size} />;
    } else {
      iconComponent = <Chat height={size - 3} width={size - 3} />;
    }
  } else if (routeName === screenNames.PROJECTS) {
    if (focused) {
      iconComponent = <ProjectsFocus height={size} width={size} />;
    } else {
      iconComponent = <Projects height={size - 3} width={size - 3} />;
    }
  } else if (routeName === screenNames.EDIT_PROFILE) {
    if (focused) {
      iconComponent = <UserFocus height={size} width={size} />;
    } else {
      iconComponent = <User height={size - 3} width={size - 3} />;
    }
  } else if (routeName === screenNames.REPORTS) {
    if (focused) {
      iconComponent = <ReportsFocus height={size} width={size} />;
    } else {
      iconComponent = <Reports height={size - 3} width={size - 3} />;
    }
  }

  return (
    <View style={{ alignItems: "center", width: wp(20) }}>
      {iconComponent}
      <AppText variant={Variant.smallCaption} style={{ color: focused ? colors.primary : colors.black04, marginTop: wp(0.8) }}>
        {capitalizeFirstLetter(routeName)}
      </AppText>
    </View>
  );
};

// String helpers
export const truncateText = (text: string, maxLength: number): string => {
  if (!text || text === "") return "";
  return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
};

export const formatedDate = (isoDateString: string): string => {
  if (!isoDateString) return "";
  return moment(isoDateString).format("DD/MM/YYYY");
};

export const formateApiDate = (isoDateString: string): string => {
  if (!isoDateString) return "";
  return moment(isoDateString).format("YYYY-MM-DD");
};

// Media functions
export const openCamera = async (options: any = {}): Promise<any> => {
  try {
    const cameraPermission = await requestCameraPermission();
    if (!cameraPermission) {
      showToast("Camera permission not granted", "Permission Error", toastTypes.error);
      return;
    }
    return ImagePicker.openCamera({
      height: 400,
      width: 400,
      cropping: !options.multiple,
      mediaType: "photo",
      ...options,
    });
  } catch (error) {
    console.error("Permission error:", error);
  }
};

export const openGallery = async (options: any = {}): Promise<any> => {
  try {
    const galleryPermission = await requestStoragePermission();
    if (!galleryPermission) {
      showToast("Gallery permission not granted", "Permission Error", toastTypes.error);
      return;
    }
    return ImagePicker.openPicker({
      multiple: options.multiple ?? false,
      height: 400,
      width: 400,
      cropping: !options.multiple,
      mediaType: "photo",
      ...options,
    });
  } catch (error: any) {
    console.log("Error in opening gallery ::: ", error.toString());
  }
};


export const calculateTotalPrice = (cartItems: Array<{ price: number; quantity: number }> = []): string => {
  const total = cartItems.reduce((sum, item) => {
    const price = parseFloat(String(item?.price || 0));
    const qty = item?.quantity || 0;
    return sum + price * qty;
  }, 0);
  return total.toFixed(2);
};

// Phone formatting
export const formatMaskedPhone = (phone: string): string => {
  const cleaned = phone?.replace(/\D/g, "");
  if (cleaned.length >= 12 && cleaned.startsWith("92")) {
    const areaCode = cleaned.slice(2, 5);
    const nextDigits = cleaned.slice(5, 7);
    return `+92 ${areaCode} ${nextDigits}*****`;
  }
  return phone;
};


export const formatDeliveredDate = (dateString: string): string =>
  moment(dateString).format("MMM D, YYYY h:mm a");

// export const generatePresignedPutUrl = async (
//   fileType: string,
//   folder: string,
//   token: string
// ): Promise<{ uploadUrl: string; fileUrl: string }> => {
//   const res = await axios.get(
//     `${BASE_URL}s3/generate-presigned-url?fileType=${fileType}&folder=${folder}`,
//     { headers: { Authorization: `Bearer ${token}` } }
//   );
//   const data = res.data?.data;
//   if (!data?.uploadUrl || !data?.fileUrl) {
//     throw new Error("Presigned URL or fileUrl is missing in response.");
//   }
//   return { uploadUrl: data.uploadUrl, fileUrl: data.fileUrl };
// };

export const uploadFileToS3WithPut = async (
  presignedUrl: string,
  filePath?: string,
  fileType?: any
): Promise<void> => {
  console.log("uploadFileToS3WithPut called:", presignedUrl, filePath);
  try {
    const fileStat = await RNFS.stat(filePath);
    const file = await RNFS.readFile(fileStat.path, "base64");
    const buffer = Buffer.from(file, "base64");

    const response = await fetch(presignedUrl, {
      method: "PUT",
      headers: {
        "Content-Type": fileType ?? "image/jpeg",
        "Content-Length": buffer.length.toString(),
      },
      body: buffer,
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Upload failed:", errorText);
      throw new Error(`Upload failed. Status: ${response.status}`);
    }
  } catch (err) {
    console.error("uploadFileToS3WithPut error:", err);
    throw err;
  }
};
export const uploadFileToS3WithPut2 = async (
  presignedUrl: string,
  filePath?: string,
  fileType?: string
): Promise<void> => {

  let actualPath = filePath;

  try {
    // Handle content:// URIs (Android only)
    if (!isIOS && filePath?.startsWith("content://")) {
      const stat = await ReactNativeBlobUtil.fs.stat(filePath);
      actualPath = stat.path;
    }

    if (!actualPath) {
      throw new Error("Invalid File");
    }

    // 🔑 Decode %20 or other URI encoding in local file path
    actualPath = decodeURIComponent(actualPath);

    // Get file info
    const fileStat = await RNFS.stat(actualPath);

    // Read file as base64
    const file = await RNFS.readFile(fileStat.path, "base64");

    // Convert base64 → buffer
    const buffer = Buffer.from(file, "base64");

    // Upload to S3
    const response = await fetch(presignedUrl, {
      method: "PUT",
      headers: {
        "Content-Type": fileType ?? "application/octet-stream", // safer fallback
        "Content-Length": buffer.length.toString(),
      },
      body: buffer,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Upload failed. Status: ${response.status}`);
    }

  } catch (err) {
    console.error("uploadFileToS3WithPut error:", err);
    throw err;
  }
};

export const generatePresignedPutUrl = async (body: any, token: string) => {

  try {
    // console.log("body::::::", body, token);
    const res = await axios.post(
      `${BASE_URL}s3/presigned-url`,
      body,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = res.data?.data;
    // console.log("data::::::231", res)
    if (!data?.uploadUrl) {
      throw new Error("Presigned URL or fileUrl is missing in response.");
    }

    return {
      uploadUrl: data.uploadUrl,
      fileUrl: data.fileUrl,
      fileKey: data.fileKey
    };
  } catch (error) {
    console.log("error::::::226", error)
  }
};

export function convertSubtasksArrayNameToTitle(
  subtasks: SubtaskInput[]
): SubtaskOutput[] {
  return subtasks.map(subtask => {
    if ('title' in subtask) {
      return subtask as SubtaskOutput;
    }
    const { name, ...rest } = subtask;
    return {
      title: name ?? "",
      ...rest
    };
  });
}

export const uploadSingleFileToS3WithPut = async (
  presignedUrl: string,
  filePath: string
): Promise<boolean> => {
  try {
    const fileStat = await RNFS.stat(filePath);
    const file = await RNFS.readFile(fileStat.path, "base64");
    const buffer = Buffer.from(file, "base64");

    const response = await fetch(presignedUrl, {
      method: "PUT",
      headers: {
        "Content-Type": "image/jpeg",
        "Content-Length": buffer.length.toString(),
      },
      body: buffer,
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Upload failed:", errorText);
      throw new Error(`Upload failed. Status: ${response.status}`);
    }
    return true;
  } catch (err) {
    console.error("uploadFileToS3WithPut error:", err);
    return false;
  }
};


export const formatTimeAMPM = (timestamp: any) => {
  if (!timestamp) return ''; // Handle null or undefined timestamp
  const date = timestamp.toDate(); // Convert Firestore Timestamp to JS Date
  return date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true, // Enable 12-hour format with AM/PM
  });
};
const fileTypes = {
  videos: [".mp4", ".avi", ".webm", ".mov"],
  images: [".jpeg", ".jpg", "png", "gif"],
  audios: [".wav", ".mp3", ".m4a"]
}


export function checkTypeAll(file: any) {
  // console.log("file >>>",file);
  // return
  if (!file) {
    return null
  }
  file = file?.toLowerCase()
  if (fileTypes["videos"].some(x => file?.endsWith(x))) return "video"
  else if (fileTypes["images"].some(x => file?.endsWith(x))) return "image"
  else if (fileTypes["audios"].some(x => file?.endsWith(x))) return "audio"
  else if (file?.endsWith(".pdf")) return "pdf"
  else return "file"
}
export const extractDocumentData = (documents: any) => {
  return documents.map((item: any) => ({
    mediaUrl: item?.uri.replace('file://', ''),
    path: item?.uri,
    filename: item?.name,
    fileSize: formatFileSize(item?.size),
    size: item?.size,
    mime: item?.type
  }));
};
export const selectDocument = async () => {
  try {
    const selectedDocuments = await pick({
      type: [types.allFiles],
    });
    // console.log('Selected Documents:', selectedDocuments);
    const documentData = extractDocumentData(selectedDocuments);
    // console.log('Extracted Document Data:', documentData);
    return documentData;
  } catch (err) {
    console.error('Document picker error:', err);
  }
};
export const formatFileSize = (sizeInBytes: number): string => {
  if (sizeInBytes < 1024) return `${sizeInBytes} B`; // bytes
  if (sizeInBytes < 1024 * 1024) return `${(sizeInBytes / 1024).toFixed(2)} KB`; // KB
  return `${(sizeInBytes / (1024 * 1024)).toFixed(2)} MB`; // MB
};

const alertPermissionNeeded = () => {
  Alert.alert(
    'Permission Required',
    'This permission is necessary. Please enable it in settings.',
    [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Open Settings', onPress: () => { /* openSettings logic if needed */ } }
    ]
  )
}

export const selectChatDocument = async ({
  fileTypes = [types.pdf],
}: {
  allowMulti?: boolean
  fileTypes?: string[]
} = {}) => {
  try {
    const results = await pick({
      type: fileTypes,
    })

    if (!results || results.length === 0) {
      return []
    }

    const copyParams = results.map(item => ({
      uri: item.uri,
      fileName: item.name
    }))

    const copyResults = await keepLocalCopy({
      files: copyParams,
      destination: 'documentDirectory'
    })

    const mapped = results.map((orig, idx) => {
      const cr = copyResults[idx]
      if (cr.status === 'success' && cr.localUri) {
        return {
          mediaUrl: cr.localUri,
          path: cr.localUri,
          filename: orig.name,
          size: orig.size,
          mime: orig.type
        }
      } else {
        return {
          mediaUrl: orig.uri,
          path: orig.uri,
          filename: orig.name,
          size: orig.size,
          mime: orig.type
        }
      }
    })

    return mapped
  } catch (err) {
    if ((err as any)?.code === 'USER_CANCELED') {
      return []
    }
    console.error('selectDocuments error', err)
    alertPermissionNeeded()
    return []
  }
}

export const openGalleryVideo = (options = {}) => {
  return new Promise((resolve, reject) => {
    ImagePicker.openPicker({
      height: 400,
      width: 400,
      mediaType: "video",
      ...options,
    })
      .then((images) => resolve(images))
      .catch((err) => reject(err))
  })
}

export const getStatusColor = (status: string) => {
  switch (status) {
    case "high":
      return {
        backgroundColor: colors.lightRed,
        color: colors.red,
      };
    case "urgent":
      return {
        backgroundColor: colors.lightRed,
        color: colors.red,
      };
    case "medium":
      return {
        backgroundColor: colors.orangeBg,
        color: colors.orange,
      };
    case "critical":
      return {
        backgroundColor: colors.lightOrange,
        color: colors.orange,
      };
    case "low":
      return {
        backgroundColor: colors.lightBlue,
        color: colors.primary,
      };
    default:
      return {
        backgroundColor: colors.whiteF2,
        color: "black",
      };
  }
};

// utils/cleanParams.ts
export const cleanParams = (params?: Record<string, any>) => {
  if (!params) return {};

  return Object.fromEntries(
    Object.entries(params).filter(([_, value]) => {
      // Exclude null, undefined, empty string (including spaces)
      if (value === null || value === undefined) return false;
      if (typeof value === "string" && value.trim() === "") return false;
      return true;
    })
  );
};

export const getLastMessage = (chat: any) => {
  // console.log("chat :::::::", chat);
  if (!chat) return "📝 No message available";
  switch (chat.contentType) {
    case "file":
      return "📁 File shared";
    case "contact":
      return "📇 Contact shared";
    case "video":
      return "🎥 Video shared";
    case "image":
      return "🖼️ Image shared";
    case "current_location":
      return "📍 Location shared";
    case "live_location":
      return "📍 Live location shared";
    case "audio":
      return "🎵 Audio message";
    case "link":
      return "🔗 Link shared";
    default:
      return chat.content || "📝 No message available";
  }
};

export const formatDate = (dateString?: string) => {
  if (!dateString) return ""
  const date = new Date(dateString)
  const now = new Date()

  const isToday = date.toDateString() === now.toDateString()

  const options: Intl.DateTimeFormatOptions = {
    hour: "numeric",
    minute: "numeric",
    hour12: true
  }

  return `${isToday ? "Today" : date.toLocaleDateString()} , ${date.toLocaleTimeString([], options)}`
}
