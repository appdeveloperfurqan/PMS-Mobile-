import { View, Pressable, Image, StyleSheet } from 'react-native';
import React, { useRef } from 'react';
import Video from 'react-native-video';
import LinearGradient from 'react-native-linear-gradient';
import { colors, hp, wp } from '@/theme';
import { AppText, RbSheetComponet } from '@/core';
import MediaPreviewSheet from './MediaPreviewSheet';
import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
import { ChatItem } from './RenderChatItem';
import CustomeLoader from '@/core/CustomeLoader';

interface ChatVideoProps {
    item: ChatItem
    longPressed?: () => void;
    disableBlur?: boolean;
}

const ChatVideo: React.FC<ChatVideoProps> = ({ item, longPressed, disableBlur }) => {
    const pnfSheetRef = useRef(null);
    const dummyVideo = 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'
    console.log("file?.mediaTypeee", item?.content)
    return (
        <View
            style={[styles.gradientContainer, {
                backgroundColor: item?.type === 'send' ? colors.primary : colors.whiteF2
            }]}
        >
            <Pressable
                disabled={disableBlur}
                onLongPress={longPressed}
                onPress={() => pnfSheetRef.current?.open()}
            >
                <View style={styles.videoContainer}>
                    <Video
                        style={styles.video}
                        source={{ uri: item?.content ?? dummyVideo }}
                        useNativeControls
                        paused
                        muted
                        // renderLoader={<CustomeLoader />}
                    />
                </View>
            </Pressable>

            <Pressable
                onLongPress={longPressed}
                disabled={disableBlur}
                onPress={() => pnfSheetRef.current?.open()}
                style={styles.playIconContainer}
            >
                <VectorIcons
                    name={iconLibName.Ionicons}
                    color={colors.white}
                    iconName="play"
                    size={30}
                />
            </Pressable>

            {item?.text && (
                <AppText color={item?.type === 'send' ? colors.white : colors.black} style={styles.textContainer}>{item?.text}</AppText>
            )}

            <View style={styles.bottomRight}>
                <AppText color={item?.type === 'send' ? colors.white : colors.gray} variant="caption">
                    22:23
                </AppText>
                {item?.type === 'send' && <VectorIcons name={iconLibName.Octicons} iconName="check" size={wp(4)} color={colors.offwhite1} />}
            </View>

            <RbSheetComponet
                ref={pnfSheetRef}
                height={hp(84)}
                bgColor={colors.whiteF2}
                children={
                    <MediaPreviewSheet sheetRef={pnfSheetRef} file={item?.content} type={'video'} />
                }
            />

        </View>
    );
};

export default ChatVideo;

const styles = StyleSheet.create({
    gradientContainer: {
        minHeight: hp(31),
        width: hp(30),
        borderRadius: hp(1.4),
        overflow: 'hidden',
    },
    videoContainer: {
        height: hp(26),
        overflow: 'hidden',
    },
    video: {
        width: hp(46),
        height: hp(26),
        borderRadius: hp(1),
        position: 'absolute',
        flex: 1,
    },
    playIconContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 30,
        justifyContent: 'center',
        alignItems: 'center',
        opacity: 0.5,
    },
    textContainer: {
        paddingHorizontal: hp(1.5),
        padding: hp(1.5),
    },
    bottomRight: {
        position: 'absolute',
        bottom: hp(0.7),
        right: wp(2),
        gap: wp(1),
        flexDirection: 'row',
        alignItems: 'center',
        // width: wp(14.5),
    },
    tickIcon: {
        width: hp(2.1),
        height: hp(1.5),
        resizeMode: 'contain',
    },
});
