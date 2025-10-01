import { View, Pressable, Image, StyleSheet } from 'react-native';
import React, { useRef } from 'react';
import Video from 'react-native-video';
import LinearGradient from 'react-native-linear-gradient';
import { colors, hp, wp } from '@/theme';
import { AppText, RbSheetComponet } from '@/core';
import MediaPreviewSheet from './MediaPreviewSheet';
import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
import CustomeLoader from '@/core/CustomeLoader';
import { useSelector } from 'react-redux';
import MessageFooter from './MessageFooter';
import { Variant } from '@/core/AppText';
import globalStyles from '@/styles/globalStyles';
import images from '@/assets/images';
import Forward from './Forward';
import { ChatItem } from '@/types/types';

interface ChatVideoProps {
    item: ChatItem
    longPressed?: () => void;
    disableBlur?: boolean;
    members?: any[];
}

const ChatVideo: React.FC<ChatVideoProps> = ({ item, longPressed, disableBlur, members }) => {
    const userInfo = useSelector((state: any) => state.auth.userInfo);
    const isSent = item?.sender?._id == userInfo?.id;
    const pnfSheetRef = useRef<any>(null);
    return (
        <View style={[globalStyles.flexRowGap, { alignItems: "flex-start" }]}>
            {!isSent &&
                <Image
                    source={item?.sender?.avatar ? { uri: item?.sender?.avatar } : images.profilePlaceholder}
                    style={[globalStyles.senderImage, { marginBottom: hp(2) }]}
                />
            }
            <View>

                {!isSent && <AppText variant={Variant.caption} color={colors.black} style={globalStyles.senderName}>{item?.sender?.name}</AppText>}
                <View
                    style={[styles.gradientContainer, {
                        backgroundColor: isSent ? colors.primary : colors.whiteF2
                    }]}
                >
                    <Pressable
                        disabled={disableBlur}
                        onLongPress={longPressed}
                        onPress={() => pnfSheetRef.current?.open()}
                    >
                        {(isSent && item?.forwardedFrom) &&
                            <View style={globalStyles.forwardedStyle}>
                                <Forward />
                            </View>
                        }
                        <View style={styles.videoContainer}>
                            <Video
                                style={styles.video}
                                source={{ uri: item?.attachments?.[0]?.url ?? "" }}
                                paused
                                muted
                                resizeMode='cover'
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
                        <AppText color={isSent ? colors.white : colors.black} style={styles.textContainer}>{item?.text}</AppText>
                    )}

                    <View style={{ padding: hp(0.5), paddingHorizontal: hp(1) }}>

                        <MessageFooter members={members} item={item} isSender={!isSent} />
                    </View>
                    <RbSheetComponet
                        ref={pnfSheetRef}
                        height={hp(84)}
                        bgColor={colors.whiteF2}
                        children={
                            <MediaPreviewSheet sheetRef={pnfSheetRef} file={item} />
                        }
                    />

                </View>
            </View>
        </View>
    );
};

export default ChatVideo;

const styles = StyleSheet.create({
    gradientContainer: {
        minHeight: hp(29.5),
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
