import React, { useEffect, useState } from 'react';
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
import { Pressable } from '@/core';

const MAX_TRANSLATE_Y = -120;

interface ChatSenderCompProps {
    onPressAddIcon: () => void;
    onPressPaid: () => void;
}

interface MediaData {
    mediaType: string;
    mediaUrl: string;
    filename: string;
}

const ChatSenderComp: React.FC<ChatSenderCompProps> = ({ onPressAddIcon, onPressPaid }) => {
    const { isRecording, recordTime, audioPath, startRecording, stopRecording } = useAudioRecorder();
    const [record, setRecord] = useState<boolean>(false);
    const [record1, setRecord1] = useState<boolean>(false);
    const [message, setMessage] = useState<string>('');
    const pressed = useSharedValue<boolean>(false);
    const offset = useSharedValue<number>(0);
    const showMaxView = useSharedValue<boolean>(false);
    const hideFirstCircle = useSharedValue<number | boolean>(false);
    const scale = useSharedValue<number>(1);
    const isFocused = useIsFocused(); // Check if the screen is focused

    useEffect(() => {
        // Stop recording when the screen loses focus
        if (!isFocused && isRecording) {
            handlePressOut(); // Stop the recording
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
                await stopRecording();
                handleVoiceSubmit(audioPath);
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
                await stopRecording();
                handleVoiceSubmit(audioPath);
            } catch (error) {
                console.error("Error during recording:", error);
            }
        }
    };

    const formatTimeStamp = (time: string): string => {
        return time.charAt(0) === "0" ? time.slice(1, 5) : time.slice(0, 5);
    };

    const getFilenameFromPath = (path: string): string => {
        // Extract filename from the path by splitting it at '/' and getting the last segment
        return path.split('/').pop() ?? '';
    };

    const handleVoiceSubmit = async (path: string) => {
        console.log('Voice message submit attempt');
        let filePath = path.replace("file:///", ""); // Ensure path is correctly formatted
        const fileExists = await RNFetchBlob.fs.exists(filePath);
        const filename = getFilenameFromPath(filePath); // Extract filename
        if (fileExists) {
            console.log("File exists:", filename);
            handleSendMesssage({ mediaType: 'audio', mediaUrl: path, filename }, 'audio');
        } else {
            console.error("File does not exist:", filename);
        }
    };

    const handleSendMesssage = async (mediaData?: MediaData, mediaType?: string) => {
        let msg = message;
        setMessage('');
        // const getID = await sendMessage(userInfo?.id, chatData?.id, msg, chatData?.chatId, mediaData, mediaType)
        // setChatId(getID);
        console.log("Sending message", msg, mediaData, mediaType);
    };

    return (
        <>
            <View style={[styles.bottom]}>
                <Pressable onPress={onPressAddIcon}>
                    <VectorIcons name={iconLibName.Feather} iconName="plus-circle" size={wp(6)} color={colors.blue} />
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
                        placeholderTextColor="#666666"
                        onChangeText={text => setMessage(text)}
                    />
                    <View
                        style={{
                            // width: wp(10),
                            alignItems: "center",
                            paddingHorizontal: wp(3.5),
                            marginLeft: wp(1.5)
                        }}
                    >
                        <Pressable onPress={() => handleSendMesssage()}>
                            <VectorIcons name={iconLibName.Feather} iconName="send" size={wp(5)} color={colors.blue} />
                        </Pressable>
                    </View>
                </View>
                <View
                    style={{
                        flexDirection: "row",
                        alignItems: "center",
                        // marginLeft: 5
                    }}
                >
                    <View style={{ height: hp(4), justifyContent: "center", alignItems: "center" }}>
                        <Animated.View style={[styles.circle]}>
                            <TouchableOpacity onPress={() => {
                                setRecord(!record);
                                handlePressOut();
                            }} style={styles.microphone}>
                                <VectorIcons name={iconLibName.Feather} iconName="mic" size={wp(5)} color={colors.blue} />
                            </TouchableOpacity>
                        </Animated.View>
                    </View>
                </View>
                <VectorIcons name={iconLibName.Feather} iconName="camera" size={wp(5)} color={colors.blue} />
            </View>
            {
                record &&
                <VoiceMessageSender
                    recordingTime={formatTimeStamp(recordTime)}
                    handlePressCancel={handlePressOut}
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
        borderTopColor:colors.offwhite3
    },
    container1: {
        flexDirection: "row",
        width: "75%",
        borderWidth: 1,
        alignItems: "center",
        height: hp(4.8),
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
        paddingHorizontal: 10,
        color: colors.grayBg,
        width: "80%",
        flex: 1,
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
