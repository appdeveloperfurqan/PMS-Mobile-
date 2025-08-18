import {
    View,
    Pressable,
    StyleSheet,
    Image,
    TouchableOpacity,
    ScrollView
} from 'react-native';
import React, { useState } from 'react';
import Video from 'react-native-video';
import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
import { AppText } from '@/core';
import globalStyles from '@/styles/globalStyles';
import { colors, hp, wp } from '@/theme';
import { dummyVideo, image1 } from '@/utilities/dummyData';

// Define props interface
interface MediaPreviewSheetProps {
    sheetRef: React.RefObject<any>;
    file?: {
        text?: string;
        mediaUrl?: string[];
        mediaType?: 'image' | 'video' | 'audio' | 'document';
        timestamp?: string | number | Date;
        [key: string]: any; // allow extra props
    };
    type?: string;
}

const MediaPreviewSheet: React.FC<MediaPreviewSheetProps> = ({ sheetRef, file, type }) => {
    const [selectedImageIndex, setSelectedImageIndex] = useState<number>(0);
    const [mainImage, setMainImage] = useState<any>(image1);

    const handleImageSelect = (image: any, index: number) => {
        setMainImage(image);
        setSelectedImageIndex(index);
    };

    return (

        <View style={{ margin: 10, backgroundColor: colors.secondary }}>
            {/* Header Close Button */}
            <View style={{ alignItems: "flex-end", padding: 10 }}>
                <Pressable onPress={() => { sheetRef?.current?.close(); }}>
                    <VectorIcons
                        name={iconLibName.Feather}
                        iconName={'x'}
                        size={26}
                        color={colors.white}
                    />
                </Pressable>
            </View>

            {/* Content Area */}
            <View style={{ height: hp(90) }}>
                {file?.mediaType === 'video' ? (
                    <View style={styles.videoContainer}>
                        <Video
                            style={styles.videoStyle}
                            source={dummyVideo}
                            useNativeControls
                            paused={false}
                            repeat
                            muted={false}
                            controls={true}
                        />
                    </View>
                ) : (
                    <View>
                        {mainImage && (
                            <Image source={image1} style={styles.mainImage} />
                        )}
                        <View style={styles.imagesContainer}>
                            <ScrollView
                                contentContainerStyle={styles.scrollContainer}
                                horizontal
                                showsHorizontalScrollIndicator={false}
                            >
                                {file?.mediaUrl?.map((image, index) => (
                                    <TouchableOpacity
                                        key={index}
                                        onPress={() => handleImageSelect(image, index)}
                                    >
                                        <Image
                                            source={image1}
                                            style={[
                                                styles.allImage,
                                                {
                                                    borderWidth: 1,
                                                    borderColor: selectedImageIndex === index
                                                        ? colors.white
                                                        : 'transparent',
                                                },
                                            ]}
                                        />
                                        {selectedImageIndex !== index && (
                                            <View style={styles.overlay} />
                                        )}
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        </View>
                    </View>
                )}

                {/* Text */}
                <View style={styles.txtContainer}>
                    <AppText>{file?.text}</AppText>
                </View>
            </View>
        </View>
    );
};

export default MediaPreviewSheet;

const styles = StyleSheet.create({
    txtContainer: {
        padding: hp(0.5),
        paddingHorizontal: hp(1.5),
        alignItems: "center",
        justifyContent: "center",
        marginTop: hp(1),
    },
    mainImage: {
        width: wp(92),
        height: hp(50),
        marginTop: hp(3),
        borderRadius: hp(1),
        resizeMode: "cover",
        marginHorizontal: hp(0.5),
    },
    videoContainer: {
        width: "100%",
        height: "70%",
        borderRadius: hp(1),
        overflow: "hidden",
        marginTop: hp(2),
    },
    videoStyle: {
        width: "100%",
        height: "100%",
        borderRadius: hp(1),
    },
    imagesContainer: {
        ...globalStyles.rowCenter,
        marginTop: hp(2),
    },
    scrollContainer: {
        alignItems: "center",
        justifyContent: "center",
        alignSelf: 'center',
        flex: 1,
    },
    allImage: {
        height: hp(8),
        width: hp(8),
        borderRadius: hp(1),
        marginLeft: wp(2),
        resizeMode: "cover",
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.4)',
        borderRadius: hp(1),
    },
});
