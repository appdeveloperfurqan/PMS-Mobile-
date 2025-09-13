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
import CustomeLoader from '@/core/CustomeLoader';
import { Attachment, ChatItem } from './RenderChatItem';
import images from '@/assets/images';

interface MediaPreviewSheetProps {
    sheetRef: React.RefObject<any>;
    file?: ChatItem
}

const MediaPreviewSheet: React.FC<MediaPreviewSheetProps> = ({ sheetRef, file }) => {
    const [selectedImageIndex, setSelectedImageIndex] = useState<number>(0);
    const [mainImage, setMainImage] = useState<any>(file?.attachments?.[0]);
    console.log("file", file)
    const handleImageSelect = (image: any, index: number) => {
        setMainImage(image);
        setSelectedImageIndex(index);
    };

    return (

        <View style={{ marginHorizontal: 10, backgroundColor: colors.whiteF2 }}>
            
            <View style={{ alignItems: "flex-end", paddingHorizontal: 10 }}>
                <Pressable onPress={() => { sheetRef?.current?.close(); }}>
                    <VectorIcons
                        name={iconLibName.Feather}
                        iconName={'x'}
                        size={26}
                        color={colors.black}
                    />
                </Pressable>
            </View>

            
            <View style={{ height: hp(90) }}>
                {file?.contentType === 'video' ? (
                    <View style={styles.videoContainer}>
                        <Video
                            style={styles.videoStyle}
                            source={{ uri: file?.attachments?.[0]?.url ?? dummyVideo }}
                            useNativeControls
                            paused={false}
                            repeat
                            muted={false}
                            controls={true}
                            renderLoader={<CustomeLoader />}
                        />
                    </View>
                ) : (
                    <View>
                        {mainImage && (
                            <Image source={{ uri: mainImage?.url }} style={styles.mainImage} defaultSource={images.profilePlaceholder}/>
                        )}
                        <View style={styles.imagesContainer}>
                            <ScrollView
                                contentContainerStyle={styles.scrollContainer}
                                horizontal
                                showsHorizontalScrollIndicator={false}
                            >
                                {file?.attachments?.map((image: Attachment, index: number) => (
                                    <TouchableOpacity
                                        key={index}
                                        onPress={() => handleImageSelect(image, index)}
                                    >
                                        <Image
                                            source={{ uri: image?.url }}
                                            style={[
                                                styles.allImage,
                                                {
                                                    borderWidth: 1,
                                                    borderColor: colors.white,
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
        marginTop: hp(2),
        borderRadius: hp(1),
        resizeMode: "cover",
        marginHorizontal: hp(0.5),
    },
    videoContainer: {
        width: "100%",
        height: "70%",
        borderRadius: hp(1),
        overflow: "hidden",
        marginTop: hp(1),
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
        flex: 1,
        gap: hp(1),
    },
    allImage: {
        height: hp(8),
        width: hp(8),
        borderRadius: hp(1),
        resizeMode: "cover",
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.4)',
        borderRadius: hp(1),
    },
});
