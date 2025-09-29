import React, { act, useEffect, useRef, useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import Animated, { useSharedValue, withTiming } from 'react-native-reanimated';
import RNFetchBlob from 'react-native-blob-util';
import { useIsFocused } from '@react-navigation/native';
import VoiceMessageSender from './VoiceMessageSender';
import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
import { requestRecordingPermission } from '@/permissions/requestRecordingPermission';
import useAudioRecorder from '@/hooks/useAudioRecorder';
import { colors, hp, wp } from '@/theme';
import { Pressable, RbSheetComponet } from '@/core';
import { InputCamera, InputPlus, Send } from '@/assets/svg';
import { useDispatch, useSelector } from 'react-redux';
import {
  delay,
  generatePresignedPutUrl,
  isIOS,
  openCamera,
  uploadFileToS3WithPut,
  uploadFileToS3WithPut2,
} from '@/utilities/helperFunctions';
import { ChatItem } from '@/navigation/types';
import MediaPickerRBSheet, { MediaItem } from './MediaPickerRBSheet';
import { addMessage } from '@/store/messagesSlice';
import globalStyles from '@/styles/globalStyles';
import { useSocket } from '@/providers/socket-context'; 

const MAX_TRANSLATE_Y = -120;

interface ChatSenderCompProps {
  onPressAddIcon: () => void;
  chatId: string;
  setLocalMessages: (messages: any) => void;
  replyTo?: ChatItem;
  closeReply?: () => void;
  handleSendCameraImage?: (uploads: any[], msg: string | undefined, type: string, sId: string) => void;
  flatListRef?: any;
}

const ChatSenderComp: React.FC<ChatSenderCompProps> = ({
  onPressAddIcon,
  chatId,
  setLocalMessages,
  replyTo,
  closeReply,
  handleSendCameraImage,
  flatListRef,
}) => {
  const userInfo = useSelector((state: any) => state.auth.userInfo);
  const token = useSelector((state: any) => state.auth.token);
  const dispatch = useDispatch();
  const { sendMessage, startTyping, stopTyping } = useSocket(); 

  const { isRecording, recordTime, audioPath, startRecording, stopRecording, audioSize } =
    useAudioRecorder();
  const [record, setRecord] = useState(false);
  const [record1, setRecord1] = useState(false);
  const [message, setMessage] = useState('');
  const pressed = useSharedValue(false);
  const offset = useSharedValue(0);
  const showMaxView = useSharedValue(false);
  const hideFirstCircle = useSharedValue(0);
  const scale = useSharedValue(1);
  const isFocused = useIsFocused();
  const librarySheetRef = useRef<any>(null);
  const [mainImage, setMainImage] = useState<MediaItem | undefined>();
  const [selectedImages, setSelectedImages] = useState<MediaItem[]>([]);

  // --- effects ---
  useEffect(() => {
    if (!isFocused && isRecording) {
      handlePressOut();
    }
  }, [isFocused]);

  useEffect(() => {
    if (record) handleLongPress();
  }, [record]);

  useEffect(() => {
    if (record1) handleLongPress();
    else handlePressOut1();
  }, [record1]);

  useEffect(() => {
    requestRecordingPermission();
  }, []);

  // --- Recording handlers ---
  const handleLongPress = () => {
    if (!isRecording) startRecording();
  };

  const handlePressOut = async () => {
    if (isRecording) {
      try {
        const { size }: any = await stopRecording();
        handleVoiceSubmit(audioPath, size);
        resetAnimation();
      } catch (error) {
        console.error('Error during recording:', error);
      }
    }
  };

  const resetAnimation = () => {
    offset.value = withTiming(0);
    pressed.value = false;
    hideFirstCircle.value = withTiming(0);
    showMaxView.value = false;
    scale.value = withTiming(1);
    setRecord(false);
    setRecord1(false);
  };

  const handlePressOut1 = async () => {
    if (isRecording) {
      try {
        const { size }: any = await stopRecording();
        handleVoiceSubmit(audioPath, audioSize);
      } catch (error) {
        console.error('Error during recording:', error);
      }
    }
  };

  const handlePressCancel = () => {
    resetAnimation();
    stopRecording();
  };

  const formatTimeStamp = (time: string): string =>
    time.charAt(0) === '0' ? time.slice(1, 5) : time.slice(0, 5);

  const getFilenameFromPath = (path: string): string =>
    path.split('/').pop() ?? '';

  // --- Sending logic ---
  const handleVoiceSubmit = async (path: string, size?: number) => {
    let filePath = path.replace('file:///', '');
    const fileExists = await RNFetchBlob.fs.exists(filePath);
    const filename = getFilenameFromPath(filePath);

    flatListRef?.current?.scrollToOffset({ offset: 0, animated: true });

    const newMessage = {
      content: message,
      createdAt: new Date().toISOString(),
      _id: Date.now().toString(),
      sId: Date.now().toString(),
      chatId,
      contentType: 'audio',
      sender: {
        _id: userInfo?.id,
        name: userInfo?.name,
        profilePic: userInfo?.profilePic,
      },
      senderName: userInfo?.name,
      sending: true,
      attachments: [
        {
          name: filename,
          url: filePath,
          size,
          type: 'audio',
        },
      ],
    };

    dispatch(addMessage({
      chatId, message: newMessage,
      _id: '',
      text: '',
      userId: '',
      createdAt: ''
    }));

    const { uploadUrl, fileUrl }: any = await generatePresignedPutUrl(
      { fileName: filename, fileType: 'audio/mpeg', fileSize: size },
      token
    );
    await uploadFileToS3WithPut(uploadUrl, filePath);

    if (fileExists) {
      const options = {
        messageType: 'audio',
        contentType: 'audio',
        replyTo: replyTo?._id,
        attachments: [
          { name: filename, url: fileUrl, size, type: 'audio' },
        ],
      };
      const content = `Sent ${options.attachments.length} file${
        options.attachments.length > 1 ? 's' : ''
      }`;
      sendMessage(chatId, content, options, newMessage.sId); // ✅ provider
      closeReply?.();
    }
  };

  const handleSendMessage = async () => {
    if (!message) return;
    flatListRef?.current?.scrollToOffset({ offset: 0, animated: true });
    const newMessage = {
      _id: Date.now().toString(),
      sId: Date.now().toString(),
      chatId,
      contentType: 'text',
      sender: {
        _id: userInfo?.id,
        name: userInfo?.name,
        profilePic: userInfo?.profilePic,
      },
      senderName: userInfo?.name,
      senderRole: userInfo?.role,
      content: message,
      createdAt: new Date().toISOString(),
      replyTo: replyTo?._id
        ? {
          content: replyTo?.content,
          messageId: replyTo,
          senderName: replyTo?.senderName,
        }
        : undefined,
      sending: true,
    };

    // setLocalMessages((prev: any) => [...prev, newMessage]);
    console.log("ssssss", newMessage)
    dispatch(addMessage({
      chatId, message: newMessage,
      _id: '',
      text: '',
      userId: '',
      createdAt: ''
    }));

    const options = {
      messageType: 'text',
      contentType: 'text',
      replyTo: replyTo?._id,
    };

    sendMessage(chatId, message, options, newMessage.sId); // ✅ provider
    closeReply?.();
    setMessage('');
  };

  const handleOpenCamera = async () => {
    try {
      const image = await openCamera();
      setSelectedImages([image]);
      setMainImage(image);
      librarySheetRef.current?.open();
    } catch (error) {
      console.error('Camera error:', error);
    }
  };

  const handleSendMedia = async (msg?: string) => {
    librarySheetRef.current?.close();

    const newMessage = {
      content: msg,
      createdAt: new Date().toISOString(),
      _id: Date.now().toString(),
      sId: Date.now().toString(),
      chatId,
      contentType: 'image',
      attachments: selectedImages.map((img) => ({
        name: img?.filename,
        url: img?.path,
      })),
      sender: {
        _id: userInfo?.id,
        name: userInfo?.name,
        profilePic: userInfo?.profilePic,
      },
      senderName: userInfo?.name,
      sending: true,
    };
    console.log("objectdasdasd", newMessage)
    dispatch(addMessage({
      chatId,
      message: newMessage,
      _id: '',
      text: '',
      userId: '',
      createdAt: ''
    }));
    let uploads: any[] = [];
    if (selectedImages.length) {
      uploads = await Promise.all(
        selectedImages.map(async (img) => {
          const { uploadUrl, fileUrl }: any = await generatePresignedPutUrl(
            { fileName: img?.filename, fileType: img?.mime, fileSize: img?.size },
            token
          );
          await uploadFileToS3WithPut2(uploadUrl, img?.path);
          return {
            name: img?.filename,
            url: fileUrl,
            size: img?.size,
            type: img?.mime || img?.type,
          };
        })
      );
    }

    handleSendCameraImage?.(uploads, msg, 'image', newMessage?.sId);
  };

  return (
    <>
      <View style={[styles.bottom, { maxHeight: 100 }]}>
        <Pressable onPress={onPressAddIcon}>
          <InputPlus height={hp(3)} width={hp(3)} />
        </Pressable>

        <View style={[styles.container1, { width: '72%' }]}>
          <TextInput
            autoCapitalize="sentences"
            placeholder="Write something"
            multiline
            style={styles.inputStyle}
            value={message}
            placeholderTextColor={colors.grayOverlay}
            onChangeText={(text) => {
              // startTyping(chatId);
              setMessage(text.replace(/^\s+/, ''))
            }}
            onFocus={() => {
              startTyping(chatId);
            }}
            onBlur={() => {
              console.log("dasdasdasdas")
              stopTyping(chatId);
            }}
          />
          <Pressable
            disabled={!message}
            style={[
              styles.sendBtn,
              { backgroundColor: message ? colors.blue : colors.grayBlur },
            ]}
            onPress={handleSendMessage}
          >
            <Send height={hp(2.5)} width={hp(2.5)} />
          </Pressable>
        </View>

        <View style={globalStyles.flexRowGap}>
          <TouchableOpacity
            onPress={() => {
              setRecord(!record);
              handlePressOut();
            }}
            style={styles.microphone}
          >
            <VectorIcons
              name={iconLibName.Feather}
              iconName="mic"
              size={wp(5)}
              color={colors.blue}
            />
          </TouchableOpacity>
          <Pressable onPress={handleOpenCamera}>
            <InputCamera height={hp(3.2)} width={hp(3.2)} />
          </Pressable>
        </View>

        <RbSheetComponet height={hp(88)} bgColor={colors.grayBg} ref={librarySheetRef}>
          <MediaPickerRBSheet
            handleSendData={handleSendMedia}
            selectedImages={selectedImages}
            mainImage={mainImage}
            setMainImage={setMainImage}
          />
        </RbSheetComponet>
      </View>

      {record && (
        <VoiceMessageSender
          recordingTime={formatTimeStamp(recordTime)}
          handlePressCancel={handlePressCancel}
          onPressSendIcon={() => {
            setRecord(!record);
            handlePressOut();
          }}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  bottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingTop: hp(1.5),
    borderTopWidth: 1,
    borderTopColor: colors.offwhite3,
  },
  container1: {
    flexDirection: 'row',
    width: '75%',
    borderWidth: 1,
    alignItems: 'center',
    minHeight: hp(4.8),
    borderColor: colors.borderGray2,
    borderRadius: 30,
    backgroundColor: colors.grayBg,
  },
  inputStyle: {
    padding: isIOS ? 10 : 5,
    color: colors.black,
    width: '80%',
    flex: 1,
  },
  sendBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.blue,
    height: hp(3.5),
    width: hp(3.5),
    borderRadius: hp(4),
    marginHorizontal: wp(1.5),
  },
  microphone: {
    height: hp(4),
    width: wp(6),
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ChatSenderComp;
