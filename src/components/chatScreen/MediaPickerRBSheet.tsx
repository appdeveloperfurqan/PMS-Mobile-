import {
    StyleSheet,
    Image,
    View,
    ScrollView,
    Pressable,
    TouchableOpacity,
    TextInput
} from 'react-native';
import React, { forwardRef, useState } from 'react';
import { checkTypeAll } from '@/utilities/helperFunctions';
import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
import globalStyles from '@/styles/globalStyles';
import { fonts } from '@/assets/fonts';
import { colors, hp, wp } from '@/theme';
import { AppText, Scrollable } from '@/core';
import { Variant } from '@/core/AppText';
import Video from 'react-native-video';

export interface MediaItem {
    path?: string;
    filename?: string;
}

interface MediaPickerRBSheetProps {
    selectedImages: MediaItem[];
    mainImage: MediaItem | null;
    setMainImage: (media: MediaItem) => void;
    handleSendData: (message: string) => void;
}

const MediaPickerRBSheet = forwardRef<any, MediaPickerRBSheetProps>(
    ({ selectedImages, mainImage, setMainImage, handleSendData }, ref) => {
        const [selectedImageIndex, setSelectedImageIndex] = useState<number>(0);
        const [message, setMesssage] = useState<string>("");

        const mainImageType = checkTypeAll(mainImage?.path);

        const handleMediaSelect = (index: number) => {
            setMainImage(selectedImages[index]);
            setSelectedImageIndex(index);
        };

        return (
            <View style={styles.container}>
                <Scrollable hasInput containerStyle={{ flex: 1 }}>

                    <View style={{ paddingHorizontal: wp(4) }} >
                        <View style={styles.container_Top}>
                            <AppText variant={Variant.subTitle} color={colors.gray}>To</AppText>
                            <Pressable onPress={() => ref && (ref as any)?.current?.close()}>
                                <VectorIcons name={iconLibName.AntDesign} iconName="close" size={20} color={colors.white} />
                            </Pressable>
                        </View>

                        <AppText style={styles.usersname} color={colors.black}>
                            John Travis, Carlos Gomes
                        </AppText>

                        {mainImage && (
                            mainImageType === 'video' ? (
                                <View style={styles.mainVideoContainer}>
                                    <Video
                                        source={{ uri: mainImage?.path }}
                                        style={styles.mainVideo}
                                        controls={true}
                                        paused={false}
                                        resizeMode="contain"
                                    />
                                </View>
                            ) : (
                                <Image
                                    source={{ uri: mainImage?.path }}
                                    style={styles.mainImage}
                                />
                            )
                        )}


                        <ScrollView contentContainerStyle={{ alignItems: 'center', justifyContent: "center", flex: 1, marginVertical: hp(1) }} horizontal showsHorizontalScrollIndicator={false}>

                            {selectedImages?.map((media, index) => {
                                const type = checkTypeAll(media?.path);
                                return (
                                    <TouchableOpacity
                                        key={index}
                                        onPress={() => handleMediaSelect(index)}
                                    >
                                        {type === 'video' ? (
                                            <View style={[
                                                styles.videoThumbnailContainer,
                                                {
                                                    borderWidth: 1,
                                                    borderColor: selectedImageIndex === index
                                                        ? colors.white
                                                        : 'transparent',
                                                }
                                            ]}>
                                                <Image
                                                    source={{ uri: media?.path }}
                                                    style={[
                                                        styles.mediaThumbnail,
                                                        {
                                                            borderWidth: 1,
                                                            borderColor: selectedImageIndex === index
                                                                ? colors.white
                                                                : 'transparent',
                                                        }
                                                    ]}
                                                />
                                                <View style={styles.playIcon}>
                                                    <VectorIcons
                                                        name={iconLibName.Ionicons}
                                                        iconName="play"
                                                        size={20}
                                                        color={colors.white}
                                                    />
                                                </View>
                                            </View>
                                        ) : (
                                            <Image
                                                source={{ uri: media?.path }}
                                                style={[
                                                    styles.mediaThumbnail,
                                                    {
                                                        borderWidth: 1,
                                                        borderColor: selectedImageIndex === index
                                                            ? colors.white
                                                            : 'transparent',
                                                    }
                                                ]}
                                            />
                                        )}
                                        {selectedImageIndex !== index && (
                                            <View style={styles.overlay} />
                                        )}
                                    </TouchableOpacity>
                                )
                            })}

                        </ScrollView>
                    </View>

                    <View style={styles.bottomContainer}>

                        <View style={styles.inputContainer}>

                            <TextInput
                                autoCapitalize="sentences"
                                placeholder="Write something "
                                multiline={true}
                                style={styles.inputStyle}
                                value={message}
                                placeholderTextColor="#666666"

                            />
                        </View>
                        <Pressable style={styles.sendButton} onPress={() => handleSendData(message)}>
                            <VectorIcons name={iconLibName.Octicons} iconName="paper-airplane" size={wp(3.8)} color={colors.white} />
                        </Pressable>
                    </View>
                </Scrollable>
            </View>
        );
    }
);

export default MediaPickerRBSheet;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    container_Top: {
        ...globalStyles.rowJustify,
        alignItems: 'center',
        paddingTop: hp(3),
    },
    mainImage: {
        width: wp(92),
        height: hp(48),
        marginTop: hp(3),
        borderRadius: hp(1),
    },
    mainVideoContainer: {
        width: wp(92),
        height: hp(48),
        marginTop: hp(3),
        borderRadius: hp(1),
        backgroundColor: colors.black,
        overflow: "hidden"
    },
    mainVideo: {
        width: wp(92),
        height: hp(48),
        marginTop: hp(3),
        borderRadius: hp(1),
    },
    usersname: {
        fontFamily: fonts.regular,
    },
    imagesContainer: {
        ...globalStyles.rowCenter,
        alignSelf: 'center',
        marginTop: hp(2),
    },
    videoThumbnailContainer: {
        height: hp(8),
        width: hp(8),
        marginLeft: wp(2),
        borderRadius: hp(1),
        overflow: 'hidden',
        backgroundColor: colors.black,
    },
    videoThumbnail: {
        height: '100%',
        width: '100%',
        borderRadius: hp(1),
    },
    playIcon: {
        position: "absolute",
        left: 28,
        top: 28,
        right: 0,
        bottom: 0
    },
    mediaThumbnail: {
        height: hp(8),
        width: hp(8),
        borderRadius: hp(1),
        marginLeft: wp(2),
    },
    bottomContainer: {
        ...globalStyles.flexRowGap,
        alignItems: 'center',
        justifyContent: "center",
        position: 'absolute',
        bottom: 0,
        height: hp(9),
        backgroundColor: colors.white,
        width: '100%',
        paddingHorizontal: wp(2),
        borderTopWidth: 1,
        borderTopColor: colors.offwhite3
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        height: hp(8),
        width: hp(8),
        borderRadius: hp(1),
        marginLeft: wp(2)
    },
    sendButton: {
        height: hp(4),
        width: hp(4),
        borderRadius: hp(5),
        backgroundColor: colors.blue,
        alignItems: 'center',
        justifyContent: 'center',
    },
    inputStyle: {
        paddingHorizontal: 10,
        color: colors.black,
        width: "100%",
        flex: 1,
    },
    inputContainer: {
        flexDirection: "row",
        width: "82%",
        borderWidth: 1,
        alignItems: "center",
        height: hp(4.8),
        borderColor: colors.borderGray2,
        borderRadius: 30,
        backgroundColor: colors.grayBg
    }
});
