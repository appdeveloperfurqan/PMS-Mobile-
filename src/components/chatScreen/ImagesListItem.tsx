import { View, Image, StyleSheet, Pressable } from 'react-native';
import React, { useRef } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import MediaPreviewSheet from './MediaPreviewSheet';
import { AppText, RbSheetComponet } from '@/core';
import images from '@/assets/images';
import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
import { colors, hp, wp } from '@/theme';
import { image1 } from '@/utilities/dummyData';
interface ImageData {
    id: string | number;
    url?: string;
}

interface ChatItem {
    text?: string;
    mediaUrl?: string[];
    mediaType?: 'image' | 'video' | 'audio' | 'document';
    timestamp?: string | number | Date;
    [key: string]: any; // allow extra props
}

interface ImagesListItemProps {
    imagesData: ImageData[];
    item: ChatItem;
    myMsgs?: boolean;
    longPressed?: () => void;
    disableBlur?: boolean;
}

const ImagesListItem: React.FC<ImagesListItemProps> = ({
    imagesData,
    item,
    myMsgs,
    longPressed,
    disableBlur,
}) => {
    const isSent = !myMsgs;
    const pnfSheetRef = useRef<any>(null);

    // Define styles for images based on index and total length
    const getStyleForImage = (index: number, length: number) => {
        if (length === 1) return { width: wp(70), height: wp(60) };
        if (length === 2) return { width: wp(34.6), height: wp(32) };
        if (length === 3) return index === 0 ? { width: wp(70), height: wp(40) } : { width: wp(34.6), height: wp(22) };
        if (length === 5) return index === 0 ? { width: wp(70), height: wp(24) } : { width: wp(34.6), height: wp(18) };
        if (length === 6) return { width: wp(34.6), height: wp(19) };
        if (length >= 7) return index < 4 ? { width: wp(34.6), height: wp(20) } : { width: wp(22.8), height: wp(20) };
        return { width: wp(34.6), height: wp(30) };
    };

    return (
        <View>
            <View
                style={[
                    styles.mainContainer,
                    {
                        minHeight: imagesData?.length === 2 ? hp(22.5) : hp(32.5),
                        backgroundColor: isSent ? colors.primary : colors.whiteF2
                    },
                ]}
            >
                <Pressable
                    onPress={() => pnfSheetRef.current?.open()}
                    onLongPress={longPressed}
                    style={styles.container}
                    disabled={disableBlur}
                >
                    {imagesData?.slice(0, 7).map((imgItem, index) => (
                        <View key={imgItem.id} style={[styles.imageWrapper, getStyleForImage(index, imagesData.length)]}>
                            {index === 6 && imagesData?.length > 7 ? (
                                <View>
                                    <Image
                                        source={{ uri: imgItem }}
                                        style={[getStyleForImage(index, imagesData?.length), styles.imagePlaceholder]}
                                    />
                                    <View style={styles.overlay}>
                                        <VectorIcons
                                            name={iconLibName.Ionicons}
                                            iconName="add-circle-outline"
                                            size={30}
                                            color={colors.white}
                                        />
                                    </View>
                                </View>
                            ) : (
                                <Image
                                    source={{ uri: imgItem }}
                                    style={getStyleForImage(index, imagesData?.length)}
                                />
                            )}
                        </View>
                    ))}
                </Pressable>

                {item?.text && (
                    <AppText color={isSent ? colors.white : colors.black} style={styles.textContainer}>{item?.text}</AppText>
                )}

                <View style={styles.bottomRight}>
                    <AppText variant="caption" color={isSent ? colors.offwhite1 : colors.textGray}>
                        12:00 {/* {formatTimeAMPM(item?.timestamp)} */}
                    </AppText>
                    {isSent && <VectorIcons name={iconLibName.Octicons} iconName="check" size={wp(4)} color={colors.offwhite1} />}
                </View>
            </View>
            <RbSheetComponet
                ref={pnfSheetRef}
                height={hp(77)}
                bgColor={colors.whiteF2}
                children={
                    <MediaPreviewSheet sheetRef={pnfSheetRef} file={item?.content} />
                }
            />

        </View>
    );
};

export default ImagesListItem;

const styles = StyleSheet.create({
    mainContainer: {
        width: wp(70),
        borderRadius: hp(1.2),
        overflow: 'hidden',
        justifyContent: "space-between",
    },
    container: {
        flexWrap: 'wrap',
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    imageWrapper: {
        marginBottom: 2,
    },
    imagePlaceholder: {
        resizeMode: 'cover',
        opacity: 0.5,
        backgroundColor: colors.gray,
    },
    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: colors.black04,
        justifyContent: 'center',
        alignItems: 'center',
    },
    textContainer: {
        paddingHorizontal: hp(1.5),
        padding: hp(1.5),
    },
    bottomRight: {
        bottom: hp(0.7),
        right: wp(3),
        // alignItems: "flex-end",
        justifyContent: "flex-end",
        width: "100%",
        flexDirection: "row",
    },
    tickIcon: {
        width: hp(2.1),
        height: hp(1.5),
        resizeMode: 'contain',
        marginLeft: wp(1.5),
    },
});
