import {
    StyleSheet,
    Image,
    View,
    Platform,
    KeyboardAvoidingView,
    ScrollView,
    Pressable,
    TouchableOpacity
} from 'react-native';
import React, { forwardRef, useState } from 'react';
// import Video from 'react-native-video';

import { checkTypeAll } from '@/utilities/helperFunctions';
import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
import globalStyles from '@/styles/globalStyles';
import { fonts } from '@/assets/fonts';
import { colors, hp, wp } from '@/theme';
import { AppInputField, AppText } from '@/core';
import { Variant } from '@/core/AppText';

// ✅ Types
interface MediaItem {
    path: string;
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
            <View style={globalStyles.container}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={{ flex: 1 }}>

                    <View style={{ paddingHorizontal: wp(4) }}>
                        <View style={styles.container_Top}>
                            <AppText variant={Variant.subTitle} color={colors.gray}>To</AppText>
                            <Pressable onPress={() => ref && (ref as any)?.current?.close()}>
                                <VectorIcons name={iconLibName.AntDesign} iconName="close" size={20} color={colors.white} />
                            </Pressable>
                        </View>

                        <AppText style={styles.usersname} color={colors.white}>
                            John Travis, Carlos Gomes
                        </AppText>

                        {/* ✅ Main Media */}
                        {/* {mainImage && (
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
                        )} */}
                        {mainImage && (
                            <Image
                                source={{ uri: mainImage?.path }}
                                style={styles.mainImage}
                            />
                        )}

                        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                            <View style={styles.imagesContainer}>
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
                            </View>
                        </ScrollView>
                    </View>

                    {/* ✅ Bottom Bar */}
                    <View style={styles.bottomContainer}>
                        <VectorIcons name={iconLibName.Feather} iconName="file" size={20} color={colors.white} />
                        <AppInputField
                            placeholder="Write something..."
                            style={styles.inputStyle}
                            onChangeText={setMesssage}
                        />
                        <Pressable onPress={() => handleSendData(message)}>
                            <VectorIcons name={iconLibName.Feather} iconName="send" size={20} color={colors.white} />
                        </Pressable>
                    </View>
                </KeyboardAvoidingView>
            </View>
        );
    }
);

export default MediaPickerRBSheet;

const styles = StyleSheet.create({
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
        ...globalStyles.rowJustify,
        alignItems: 'center',
        position: 'absolute',
        bottom: 0,
        height: hp(9.5),
        paddingBottom: hp(2),
        backgroundColor: colors.gray,
        width: wp(100),
        paddingHorizontal: wp(2)
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        height: hp(8),
        width: hp(8),
        borderRadius: hp(1),
        marginLeft: wp(2)
    },
    inputStyle: {
        width: wp(75),
        marginBottom: hp(-1.5),
    }
});
