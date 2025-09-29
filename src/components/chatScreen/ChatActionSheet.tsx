import React, { forwardRef, useRef, useState } from "react";
import { View, TouchableOpacity, StyleSheet, Alert, Pressable } from "react-native";
import { colors, getFontSize, hp, wp } from "@/theme";
import VectorIcons, { iconLibName } from "@/theme/vectorIcon";
import { AppText, RbSheetComponet } from "@/core";
import MediaPickerRBSheet, { MediaItem } from "./MediaPickerRBSheet";
import globalStyles from "@/styles/globalStyles";
import { checkTypeAll, generatePresignedPutUrl, openCamera, openGallery, openGalleryVideo, selectChatDocument, selectDocument, uploadFileToS3WithPut, uploadFileToS3WithPut2 } from "@/utilities/helperFunctions";
import { CameraIcon } from "@/assets/svg";
import { useDispatch, useSelector } from "react-redux";
import { addMessage } from "@/store/messagesSlice";

interface DocumentItem {
    uri?: string;
    type?: string;
    name?: string;
    fileType?: string;
}

interface ActionItem {
    title: string;
    icon: React.ReactNode;
}

interface ChatActionSheetProps {
    data: ActionItem[];
    handleSendData: (imageKeys: {
    name: string;
    url: string;
    size: number;
    type: string;
    }[], payload: any, message?: string, sid?: string) => void;
    onClose?: () => void;
    setLocalMessages?: (messages: any) => void
    chatId?: string
    closeReply?: () => void
}

export type ChatActionSheetRef = {
    open: () => void;
    close: () => void;
};

const ChatActionSheet = forwardRef<ChatActionSheetRef, ChatActionSheetProps>(
    ({ data, handleSendData, onClose, setLocalMessages, chatId, closeReply }, ref) => {
        const pollRef = useRef<any>(null);
        const librarySheetRef = useRef<any>(null);
        const userInfo = useSelector((state: any) => state.auth.userInfo);
        const [mainImage, setMainImage] = useState<MediaItem | undefined>();
        const [selectedImages, setSelectedImages] = useState<MediaItem[]>([]);
        const [selectedDoc, setSelectedDoc] = useState<DocumentItem[] | null>(null);
        const [selectLibrary, setSelectLibrary] = useState(false);
        const [mediaType, setMediaType] = useState("");
        const token = useSelector((state: any) => state.auth.token);
        const [isLoading, setIsLoading] = useState(false);
        const dispatch = useDispatch();

        function getFileNameFromPath(path: any): string {
            if (!path) return "unknown";
            // Remove query params if any
            const cleanPath = path.split("?")[0];
            // Take the last segment after `/`
            return cleanPath.substring(cleanPath.lastIndexOf("/") + 1);
        }


        const handleSendMedia = async (message?: string) => {
            librarySheetRef.current?.close();
            setTimeout(() => {
                onClose?.()
            }, 600);
            const newMessage = {
                text: message || '',
                createdAt: new Date().toISOString(),
                _id: Date.now().toString(),
                sId: Date.now().toString(),
                chatId: chatId || '',
                contentType: mediaType,
                attachments: selectedImages.map((img: any) => {
                    return { name: img?.filename, url: img?.path }
                }),
                userId: userInfo?.id || '',
                sender: {
                    _id: userInfo?.id,
                    name: userInfo?.name,
                    profilePic: userInfo?.profilePic
                },
                senderName: userInfo?.name,
                sending: true
            };
            console.log("object", newMessage)
            dispatch(addMessage({ message: newMessage }));
            // setLocalMessages((prevMessages: any) => {
            //     return [...prevMessages, newMessage];
            // })

            // return
            closeReply?.()
            setIsLoading(true);
            let imageKeys: { name: string, url: string, size: number, type: string }[] = []

            if (selectedImages.length) {
                const uploads = await Promise.all(
                    selectedImages.map(async (img: MediaItem) => {
                        const fileName = img?.filename || getFileNameFromPath(img?.path);


                        const imageData = {
                            fileName: fileName,
                            fileType: img?.mime,
                            fileSize: img?.size,
                        }
                        const { uploadUrl, fileUrl, fileType }: any = await generatePresignedPutUrl(imageData, token);
                        await uploadFileToS3WithPut2(uploadUrl, img?.path, fileType)
                        return {
                            name: img?.filename || getFileNameFromPath(img?.path),
                            url: fileUrl as string,
                            size: img?.size ?? 0,
                            type: img?.mime || img?.type || ''
                        }
                    })
                )
                imageKeys = uploads
            }


            handleSendData(imageKeys, message, mediaType, newMessage?.sId);
            setIsLoading(false);
        }
        const handleOpenGallery = async () => {
            try {
                const images = await openGallery({ multiple: true });
                setSelectedImages(images);
                setMainImage(images?.[0]);
                setMediaType("image");
                // return
                setTimeout(() => {
                    librarySheetRef?.current?.open();
                }, 600);
            } catch (error) {
                console.error("Gallery error:", error);
            }
        };

        const handleVideoSelection = async () => {
            try {
                const video = await openGalleryVideo() as MediaItem;
                setMediaType("video");
                setSelectedImages([video]);
                setMainImage(video);
                librarySheetRef.current?.open();
            } catch (error) {
                console.error("Video selection error:", error);
            }
        };

        const handleOpenCamera = async () => {
            try {
                const image = await openCamera();
                console.log("image::::", image)
                // return
                setSelectedImages([image]);
                setMainImage(image);
                setMediaType("image");
                librarySheetRef.current?.open();
            } catch (error) {
                console.error("Camera error:", error);
            }
        };

        const handleDocumentPick = async () => {
            try {
                const documents = await selectChatDocument();
                const transformedDocuments: MediaItem[] = documents.map(doc => ({
                    ...doc,
                    filename: doc.filename || undefined,
                    size: doc.size || undefined,
                    mime: doc.mime || undefined,
                }));
                setMainImage(transformedDocuments[0]);
                setMediaType('file');
                setSelectedImages(transformedDocuments);
                librarySheetRef.current?.open();
            } catch (error) {
                console.error("Document selection error:", error);
            }
        };


        const handleTabPress = (title: string) => {
            const actions: Record<string, () => void> = {
                Camera: handleOpenCamera,
                Library: () => setSelectLibrary(true),
                Images: handleOpenGallery,
                Videos: handleVideoSelection,
                Document: handleDocumentPick,
                Poll: () => pollRef?.current?.open(),
            };
            actions[title]?.() ?? console.log("No handler found for:", title);
        };


        const ActionButton = ({
            title,
            icon,
            onPress,
        }: {
            title: string;
            icon: React.ReactNode;
            onPress: () => void;
        }) => (
            <Pressable onPress={onPress}>
                <View style={styles.icon}>{icon}</View>
                <AppText style={styles.buttonTitle}>{title}</AppText>
            </Pressable>
        );

        return (
            <View style={styles.wrapper}>
                {selectLibrary ? (
                    <View style={styles.container}>
                        <ActionButton
                            title="Back"
                            icon={
                                <VectorIcons
                                    name={iconLibName.AntDesign}
                                    iconName="back"
                                    size={wp(5)}
                                    color={colors.white}
                                />
                            }
                            onPress={() => setSelectLibrary(false)}
                        />
                        <ActionButton title="Images" icon={<CameraIcon />} onPress={() => handleTabPress("Images")} />
                        <ActionButton
                            title="Videos"
                            icon={
                                <VectorIcons
                                    name={iconLibName.Entypo}
                                    iconName="video"
                                    size={wp(4.5)}
                                    color={colors.white}
                                />
                            }
                            onPress={() => handleTabPress("Videos")}
                        />
                    </View>
                ) : (
                    <View style={styles.container}>
                        {data.map(({ title, icon }, index) => (
                            <TouchableOpacity
                                key={index}
                                style={{ alignItems: "center" }}
                                onPress={() => (title === "Library" ? setSelectLibrary(true) : handleTabPress(title))}
                            >
                                <View style={styles.icon}>{icon}</View>
                                <AppText style={styles.buttonTitle}>{title}</AppText>
                            </TouchableOpacity>
                        ))}
                    </View>
                )}

                <RbSheetComponet height={hp(88)} bgColor={colors.grayBg} ref={librarySheetRef}>
                    <MediaPickerRBSheet
                        handleSendData={handleSendMedia}
                        selectedImages={selectedImages}
                        mainImage={mainImage}
                        setMainImage={setMainImage}
                        isLoading={isLoading}
                    />
                </RbSheetComponet>
            </View>
        );
    }
);

export default ChatActionSheet;

// ---------- Styles ----------
const styles = StyleSheet.create({
    wrapper: {
        paddingVertical: hp(4),
        paddingHorizontal: wp(4),
    },
    container: {
        ...globalStyles.rowJustify,
        width: "100%",
        paddingHorizontal: hp(2),
    },
    buttonTitle: {
        fontSize: getFontSize(13),
        textAlign: "center",
    },
    icon: {
        backgroundColor: colors.blue,
        height: hp(6),
        width: hp(6),
        alignItems: "center",
        justifyContent: "center",
        borderRadius: hp(5),
        marginBottom: hp(1),
    },
});
