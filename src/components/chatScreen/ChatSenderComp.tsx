import React, { use, useEffect, useRef, useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import Animated, {
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';
import RNFetchBlob from 'react-native-blob-util';
import { useIsFocused } from '@react-navigation/native';
import VoiceMessageSender from './VoiceMessageSender';
import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
import { requestRecordingPermission } from '@/permissions/requestRecordingPermission';
import useAudioRecorder from '@/hooks/useAudioRecorder';
import { colors, hp, wp } from '@/theme';
import { Pressable, RbSheetComponet } from '@/core';
import { InputCamera, InputPlus, Send } from '@/assets/svg';
import socketService from '@/services/socket.service';
import { useDispatch, useSelector } from 'react-redux';
import { delay, generatePresignedPutUrl, isIOS, openCamera, uploadFileToS3WithPut, uploadFileToS3WithPut2 } from '@/utilities/helperFunctions';
import { ChatItem } from './RenderChatItem';
import MediaPickerRBSheet, { MediaItem } from './MediaPickerRBSheet';
import { addMessage } from '@/store/messagesSlice';

const MAX_TRANSLATE_Y = -120;

interface ChatSenderCompProps {
    onPressAddIcon: () => void;
    chatId: string
    setLocalMessages: (messages: any) => void
    replyTo?: ChatItem,
    closeReply?: () => void
    handleSendCameraImage?: () => void
}



const ChatSenderComp: React.FC<ChatSenderCompProps> = ({ onPressAddIcon, chatId, setLocalMessages, replyTo, closeReply, handleSendCameraImage }) => {
    const userInfo = useSelector((state: any) => state.auth.userInfo);
    const dispatch = useDispatch();
    const token = useSelector((state: any) => state.auth.token)
    const { isRecording, recordTime, audioPath, startRecording, stopRecording, audioSize } = useAudioRecorder();
    const [record, setRecord] = useState<boolean>(false);
    const [record1, setRecord1] = useState<boolean>(false);
    const [message, setMessage] = useState<string>('');
    const pressed = useSharedValue<boolean>(false);
    const offset = useSharedValue<number>(0);
    const showMaxView = useSharedValue<boolean>(false);
    const hideFirstCircle = useSharedValue<number | boolean>(false);
    const scale = useSharedValue<number>(1);
    const isFocused = useIsFocused();
    const librarySheetRef = useRef<any>(null);
    const [mainImage, setMainImage] = useState<MediaItem | undefined>();
    const [selectedImages, setSelectedImages] = useState<MediaItem[]>([]);
    useEffect(() => {

        if (!isFocused && isRecording) {
            handlePressOut();
        }
    }, [isFocused]);

    useEffect(() => {
        if (record) {
            handleLongPress();
        }
    }, [record]);

    useEffect(() => {
        if (record1) {
            handleLongPress();
        } else {
            handlePressOut1();
        }
    }, [record1]);

    useEffect(() => {
        requestRecordingPermission();
    }, []);

    const handleLongPress = () => {
        if (!isRecording) {
            startRecording();
        }
    };

    const handlePressOut = async () => {
        if (isRecording) {
            try {
                const { size }: any = await stopRecording();
                // await delay(1000)
                console.log("size::::", size)
                handleVoiceSubmit(audioPath, size);
                setRecord(false);
                resetAnimation();
                console.log('Recording stopped');
            } catch (error) {
                console.error("Error during recording:", error);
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
                // await delay(1000)
                console.log("size::::", size)
                handleVoiceSubmit(audioPath, audioSize);
            } catch (error) {
                console.error("Error during recording:", error);
            }
        }
    };
    const handlePressCancel = () => {
        resetAnimation();
        setRecord(false);
        setRecord1(false);
        stopRecording();

    }

    const formatTimeStamp = (time: string): string => {
        return time.charAt(0) === "0" ? time.slice(1, 5) : time.slice(0, 5);
    };

    const getFilenameFromPath = (path: string): string => {
        return path.split('/').pop() ?? '';
    };
    const handleVoiceSubmit = async (path: string, size?: number) => {
        let filePath = path.replace("file:///", "");
        console.log('Voice message submit attempt', path, filePath);
        const fileExists = await RNFetchBlob.fs.exists(filePath);
        const filename = getFilenameFromPath(filePath);

        const audioFile = {
            fileName: filename,
            fileType: 'audio/mpeg',
            fileSize: size,
        }
        console.log("imageData", audioFile, audioSize)
        // return
        const newMessage = {
            content: message,
            createdAt: new Date().toISOString(),
            _id: Date.now().toString(),
            sId: Date.now().toString(),
            chatId: chatId,
            contentType: "audio",
            sender: {
                _id: userInfo?.id,
                name: userInfo?.name,
                profilePic: userInfo?.profilePic
            },
            senderName: userInfo?.name,
            sending: true,
            attachments: [{
                name: filename,
                url: filePath,
                size: size,
                type: 'audio'
            }]
        };
        dispatch(addMessage({ chatId, message: newMessage }));
        setLocalMessages((prevMessages: any) => {

            return [...prevMessages, newMessage];
        })
        const { uploadUrl, fileUrl }: any = await generatePresignedPutUrl(audioFile, token);
        console.log("uploadUrl", uploadUrl, fileUrl)
        await uploadFileToS3WithPut(uploadUrl, filePath)
        if (fileExists) {
            console.log("File exists:", filename);
            // handleSendMesssage();

            const messageOptions = {
                messageType: "audio",
                contentType: "audio",
                replyTo: replyTo?._id ? replyTo._id : undefined,
                attachments: [{
                    name: filename,
                    url: fileUrl,
                    size: size,
                    type: 'audio'
                }]
            };
            const content = `Sent ${messageOptions?.attachments?.length} file${messageOptions?.attachments.length > 1 ? 's' : ''}`;

            socketService.sendMessage(
                chatId,
                content,
                messageOptions,
                newMessage?.sId
            );
            closeReply?.();
        } else {
            console.error("File does not exist:", filename);
        }
    };

    const handleSendMesssage = async (attachments?: any) => {
        if (!message) return
        const newMessage = {
            _id: Date.now().toString(),
            sId: Date.now().toString(),
            chatId: chatId,
            contentType: "text",
            sender: {
                _id: userInfo?.id,
                name: userInfo?.name,
                profilePic: userInfo?.profilePic
            },
            senderName: userInfo?.name,
            senderRole: userInfo?.role,
            content: message,
            createdAt: new Date().toISOString(),
            replyTo: replyTo?._id ? {
                content: replyTo?.content,
                messageId: replyTo,
                senderName: replyTo?.senderName
            } : undefined,

            sending: true
        };
        setLocalMessages((prevMessages: any) => {

            return [...prevMessages, newMessage];
        })

        const messageOptions = {
            messageType: "text",
            contentType: "text",
            replyTo: replyTo?._id ? replyTo._id : undefined,
            // attachments: undefined
        };
        console.log("www",    newMessage?.sId)
        socketService.sendMessage(
            chatId,
            message,
            messageOptions,
            newMessage?.sId
        );
        dispatch(addMessage({ chatId, message: newMessage }));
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
            console.error("Camera error:", error);
        }
    };
    const handleSendMedia = async (message?: string) => {
        librarySheetRef.current?.close();
        const newMessage = {
            message,
            createdAt: new Date().toISOString(),
            _id: Date.now().toString(),
            chatId: chatId,
            contentType: "image",
            attachments: selectedImages.map((img: any) => {
                return { name: img?.filename, url: img?.path }
            }),

            sender: {
                _id: userInfo?.id,
                name: userInfo?.name,
                profilePic: userInfo?.profilePic
            },
            senderName: userInfo?.name,
            sending: true
        };
        console.log('newMessage', newMessage);
        setLocalMessages((prevMessages: any) => {
            return [...prevMessages, newMessage];
        })
        // return
        let imageKeys: { name: string, url: string, size: number, type: string }[] = []
        if (selectedImages.length) {
            const uploads = await Promise.all(
                selectedImages.map(async (img: MediaItem) => {
                    // console.log('Image Path:', img)
                    // return

                    const imageData = {
                        fileName: img?.filename,
                        fileType: img?.mime,
                        fileSize: img?.size,
                    }
                    console.log('imageData', imageData)
                    const { uploadUrl, fileUrl }: any = await generatePresignedPutUrl(imageData, token);
                    await uploadFileToS3WithPut2(uploadUrl, img?.path)
                    return {
                        name: img?.filename,
                        url: fileUrl,
                        size: img?.size,
                        type: img?.mime || img?.type
                    }
                })
            )
            imageKeys = uploads
        }


        handleSendCameraImage(imageKeys, message, 'image');
    }
    return (
        <>
            <View style={[styles.bottom, { maxHeight: 100 }]}>
                <Pressable onPress={onPressAddIcon}>
                    <InputPlus height={hp(3)} width={hp(3)} />
                </Pressable>
                <View
                    style={[styles.container1, { width: "72%", }]}
                >
                    <TextInput
                        autoCapitalize="sentences"
                        placeholder="Write something "
                        multiline={true}
                        style={styles.inputStyle}
                        value={message}
                        placeholderTextColor={colors.grayOverlay}
                        onChangeText={(text) => {
                            const cleaned = text.replace(/^\s+/, "");
                            setMessage(cleaned);
                          }}
                    />

                    <Pressable disabled={!message} style={[styles.sendBtn, { backgroundColor: message ? colors.blue : colors.grayBlur }]} onPress={() => handleSendMesssage()}>
                        <Send height={hp(2.5)} width={hp(2.5)} />
                    </Pressable>

                </View>
                <View
                    style={{
                        flexDirection: "row",
                        alignItems: "center",
                        // marginLeft: 5,
                        gap: wp(2)
                    }}
                >

                    <TouchableOpacity onPress={() => {
                        setRecord(!record);
                        handlePressOut();
                    }} style={styles.microphone}>
                        <VectorIcons name={iconLibName.Feather} iconName="mic" size={wp(5)} color={colors.blue} />
                    </TouchableOpacity>
                    <Pressable onPress={() => handleOpenCamera()}>
                        <InputCamera height={hp(3.2)} width={hp(3.2)} />
                    </Pressable>
                </View>
                <RbSheetComponet height={hp(88)} bgColor={colors.grayBg} ref={librarySheetRef}>
                    <MediaPickerRBSheet
                        handleSendData={handleSendMedia}
                        selectedImages={selectedImages}
                        mainImage={mainImage}
                        setMainImage={setMainImage}
                    // isLoading={isLoading}
                    />
                </RbSheetComponet>
            </View>
            {
                record &&
                <VoiceMessageSender
                    recordingTime={formatTimeStamp(recordTime)}
                    handlePressCancel={handlePressCancel}
                    onPressSendIcon={() => {
                        setRecord(!record);
                        handlePressOut();
                    }}
                />
            }
        </>
    );
};

const styles = StyleSheet.create({
    micContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        padding: 10
    },
    bold: {
        fontWeight: "bold"
    },
    overlay: {
        height: 200
    },
    bottom: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 15,
        paddingTop: hp(1.5),
        borderTopWidth: 1,
        borderTopColor: colors.offwhite3
    },
    container1: {
        flexDirection: "row",
        width: "75%",
        borderWidth: 1,
        alignItems: "center",
        // height: hp(4.8),
        minHeight: hp(4.8),
        borderColor: colors.borderGray2,
        borderRadius: 30,
        backgroundColor: colors.grayBg
    },
    circle: {
        height: 20,
        width: 20,
        backgroundColor: "transparent",
        borderRadius: 40,
        alignItems: "center",
        justifyContent: "center"
    },
    inputStyle: {
        padding: isIOS ? 10 : 5,
        color: colors.black,
        width: "80%",
        flex: 1,
        // minHeight: 40
    },
    sendBtn: {
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.blue,
        height: hp(3.5),
        width: hp(3.5),
        borderRadius: hp(4),
        marginHorizontal: wp(1.5),
    },
    maxView: {
        height: hp(5.5),
        width: wp(12),
        position: "absolute",
        borderRadius: 60,
        transform: [{ translateY: MAX_TRANSLATE_Y }],
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.primary,
        padding: 10,
        right: wp(-1.3)
    },
    microphone: {
        fontSize: 24,
        backgroundColor: "transparent",
        height: hp(4),
        width: wp(6),
        borderRadius: 40,
        alignItems: "center",
        justifyContent: "center"
    }
});

export default ChatSenderComp;
