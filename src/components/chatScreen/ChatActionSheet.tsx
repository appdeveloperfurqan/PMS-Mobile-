import React, { forwardRef, useRef, useState } from "react";
import { View, TouchableOpacity, StyleSheet, Alert, Pressable } from "react-native";
import { colors, getFontSize, hp, wp } from "@/theme";
import VectorIcons, { iconLibName } from "@/theme/vectorIcon";
import { AppText, RbSheetComponet } from "@/core";
import MediaPickerRBSheet, { MediaItem } from "./MediaPickerRBSheet";
import globalStyles from "@/styles/globalStyles";
import { openCamera, openGalleryVideo, selectDocument } from "@/utilities/helperFunctions";
import { CameraIcon } from "@/assets/svg";

// ---------- Types ----------
interface DocumentItem {
    uri?: string;
    type?: string;
    name?: string;
}

interface ActionItem {
    title: string;
    icon: React.ReactNode;
}

interface ChatActionSheetProps {
    data: ActionItem[];
    handleSendData: (type: string, payload: any, message?: string) => void;
}

export type ChatActionSheetRef = {
    open: () => void;
    close: () => void;
};

// ---------- Component ----------
const ChatActionSheet = forwardRef<ChatActionSheetRef, ChatActionSheetProps>(
    ({ data, handleSendData }, ref) => {
        const pollRef = useRef<any>(null);
        const librarySheetRef = useRef<any>(null);
        const pickerSheetRef = useRef<any>(null);

        const [mainImage, setMainImage] = useState<MediaItem | undefined>();
        const [selectedImages, setSelectedImages] = useState<MediaItem[]>([]);
        const [selectedDoc, setSelectedDoc] = useState<DocumentItem[] | null>(null);
        const [selectLibrary, setSelectLibrary] = useState(false);
        const [mediaType, setMediaType] = useState("");

        // ---------- Handlers ----------
        const handleSendMedia = (message?: string) => {
            if (selectedImages.length === 0) {
                return Alert.alert("Error", "No media selected!");
            }
            const payload = selectedImages.map(({ path, filename }) => ({
                mediaUrl: path,
                filename,
            }));
            handleSendData(mediaType, payload, message);
        };

        const handleOpenGallery = async () => {
            try {
                const { openGallery } = await import("@/utilities/helperFunctions");
                const images = await openGallery();
                setSelectedImages([images]);
                setMainImage(images);
                setMediaType("image");
                // return
                setTimeout(() => {
                    librarySheetRef?.current?.open();
                }, 400);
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
                const document = await selectDocument();
                setSelectedDoc(document);
                handleSendData("document", document, document?.[0]?.filename);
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

        // ---------- Reusable Button ----------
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
