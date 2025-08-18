import { View, TouchableOpacity, StyleSheet, Alert, Pressable } from 'react-native';
import React, { forwardRef, useRef, useState } from 'react';
import RbSheetCompnonet from '../RbSheetComponet';
import CustomTextComp from '../CustomTextComp';
import globalStyles from '../../utilities/globalStyles';
import { getFontSize, hp, wp } from 'config';
import { isIOS, openGalleryVideo, openCamera, openGallery, selectDocument } from '../../utilities/helperFunctions/helperFunctions';
import { colors } from '@/theme';
import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
import { RbSheetComponet } from '@/core';
import MediaPickerRBSheet from './MediaPickerRBSheet';

// ---------- Types ----------
interface MediaItem {
    path: string;
    filename?: string;
}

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
        const [mainImage, setMainImage] = useState<MediaItem | undefined>(undefined);
        const [selectedImages, setSelectedImages] = useState<MediaItem[]>([]);
        const [selectedDoc, setSelectedDoc] = useState<DocumentItem[] | null>(null);
        const [selectLibrary, setSelectLibrary] = useState<boolean>(false);
        const [mediaType, setMediaType] = useState<string>("");

        const handleSendMedia = async (message?: string) => {
            try {
                if (selectedImages?.length > 0) {
                    const payload = selectedImages.map(({ path, filename }) => ({
                        mediaUrl: path,
                        filename,
                    }));
                    handleSendData(mediaType, payload, message);
                } else {
                    Alert.alert("Error", "No media selected!");
                }
            } catch (error) {
                console.log("Error sending media:", error);
                Alert.alert("Error", "Failed to send media. Please try again.");
            }
        };

        const handleOpenGallery = () => {
            openGallery().then((images: MediaItem[]) => {
                setSelectedImages(images);
                setMainImage(images[0]);
                setMediaType("image");
                setTimeout(() => {
                    librarySheetRef.current?.open();
                }, 400);
            });
        };

        // const handleVideoSelection = () => {
        //     openGalleryVideo().then((video: MediaItem) => {
        //         setMediaType("video");
        //         setSelectedImages([video]);
        //         setMainImage(video);
        //         setTimeout(() => {
        //             librarySheetRef.current?.open();
        //         }, 400);
        //     });
        // };

        const handleOpenCamera = () => {
            openCamera()
                .then((image: MediaItem) => {
                    setSelectedImages([image]);
                    setMainImage(image);
                    setMediaType("image");
                    setTimeout(() => {
                        librarySheetRef.current?.open();
                    }, 400);
                })
                .catch((error: unknown) => {
                    console.error("Camera error:", error);
                });
        };

        const handleDocumentPick = async () => {
            try {
                const document = await selectDocument();
                setSelectedDoc(document);
                handleSendData("document", document, document?.[0]?.filename);
            } catch (error) {
                console.log("Document selection error:", error);
            }
        };

        const handleTabPress = (title: string) => {
            switch (title) {
                case "Camera":
                    handleOpenCamera();
                    break;
                case "Library":
                case "Images":
                    handleOpenGallery();
                    break;
                // case "Videos":
                //     handleVideoSelection();
                //     break;
                case "Document":
                    handleDocumentPick();
                    break;
                case "Poll":
                    pollRef?.current?.open();
                    break;
                default:
                    console.log("Component not found for:", title);
            }
        };

        return (
            <RbSheetCompnonet
                ref={ref}
                height={hp(30)}
                bgColor={colors.secondary}
                backgroundColor={colors.secondary}
            >
                <View>
                    {selectLibrary ? (
                        <View style={{ flexDirection: "row", margin: hp(3) }}>
                            {/* Back Button */}
                            <View style={styles.libIconContainer}>
                                <Pressable
                                    onPress={() => setSelectLibrary(false)}
                                    style={styles.libraryIcons}
                                >
                                    <VectorIcons
                                        name={iconLibName.AntDesign}
                                        iconName="back"
                                        size={wp(5)}
                                        color={colors.white}
                                    />
                                </Pressable>
                                <CustomTextComp style={styles.buttonTitle}>Back</CustomTextComp>
                            </View>

                            {/* Images */}
                            <View style={styles.libIconContainer}>
                                <Pressable
                                    onPress={() => handleTabPress("Images")}
                                    style={[styles.libraryIcons, { backgroundColor: colors.tertiary }]}
                                >
                                    <VectorIcons
                                        name={iconLibName.Entypo}
                                        iconName="images"
                                        size={wp(4.5)}
                                        color={colors.white}
                                    />
                                </Pressable>
                                <CustomTextComp style={styles.buttonTitle}>Images</CustomTextComp>
                            </View>

                            {/* Videos */}
                            <View style={styles.libIconContainer}>
                                <Pressable
                                    onPress={() => handleTabPress("Videos")}
                                    style={[styles.libraryIcons, { backgroundColor: colors.nileBlue }]}
                                >
                                    <VectorIcons
                                        name={iconLibName.Entypo}
                                        iconName="video"
                                        size={wp(4.5)}
                                        color={colors.white}
                                    />
                                </Pressable>
                                <CustomTextComp style={styles.buttonTitle}>Videos</CustomTextComp>
                            </View>
                        </View>
                    ) : (
                        <View style={styles.container}>
                            {data.map((item, index) => (
                                <TouchableOpacity
                                    key={index}
                                    style={styles.iconContainer}
                                    onPress={() => {
                                        if (item?.title === "Library") {
                                            setSelectLibrary(true);
                                        } else {
                                            handleTabPress(item?.title);
                                        }
                                    }}
                                >
                                    <View>{item?.icon}</View>
                                    <CustomTextComp style={styles.buttonTitle}>
                                        {item?.title}
                                    </CustomTextComp>
                                </TouchableOpacity>
                            ))}
                        </View>
                    )}

                    <RbSheetComponet
                        height={hp(88)}
                        bgColor={colors.grayBg}
                        ref={pickerSheetRef}
                    >
                        <MediaPickerRBSheet
                            ref={librarySheetRef}
                            handleSendData={handleSendMedia}
                            selectedImages={selectedImages}
                            mainImage={mainImage}
                            setMainImage={setMainImage}
                        />
                    </RbSheetComponet>
                </View>
            </RbSheetCompnonet>
        );
    }
);

export default ChatActionSheet;

// ---------- Styles ----------
const styles = StyleSheet.create({
    container: {
        flex: 1,
        ...globalStyles.flexRowWithAlignCenter,
        flexWrap: "wrap",
        paddingTop: hp(2.5),
    },
    iconContainer: {
        alignItems: "center",
        justifyContent: "space-between",
        width: isIOS ? wp(24.5) : wp(25),
        marginTop: hp(3),
        height: hp(8.8),
    },
    buttonTitle: {
        fontSize: getFontSize(13),
    },
    libIconContainer: {
        alignItems: "center",
        justifyContent: "center",
        marginRight: wp(12),
        marginTop: hp(1),
    },
    libraryIcons: {
        backgroundColor: colors.primaryColor,
        height: hp(5),
        width: hp(5),
        alignItems: "center",
        justifyContent: "center",
        borderRadius: hp(5),
        marginBottom: hp(2),
    },
});
