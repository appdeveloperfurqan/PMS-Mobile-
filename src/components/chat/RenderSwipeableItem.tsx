import React, { memo, useRef } from 'react';
import { Dimensions, Image, Pressable, StyleSheet, View, ViewStyle, ImageStyle } from 'react-native';
import Swipeable, { SwipeableProps } from 'react-native-gesture-handler/Swipeable';
import { Pin, Pinned } from '@/assets/svg';
import { formatTimeAMPM, getLastMessage, truncateText } from '@/utilities/helperFunctions';
import { AppText } from '@/core';
import { colors, hp, wp } from '@/theme';
import images from '@/assets/images';
import { Variant } from '@/core/AppText';
import LinearGradient from 'react-native-linear-gradient';


interface ChatItem {
    id: string | number;
    chatId?: string | number;
    chat_id?: string | number;
    photo?: string;
    name?: string;
    lastMessage?: {
        content?: string;
    };
    timestamp?: number;
    seen?: boolean;
    pinned?: boolean;
    chatType?: string
}

interface RenderSwipeableItemProps {
    item: ChatItem;
    onPinToggle: (chatId?: string | number) => void;
    onDelete: (chatId?: string | number) => void;
    renderRightActions?: SwipeableProps['renderRightActions'];
    onPress: () => void;
}

const RenderSwipeableItem: React.FC<RenderSwipeableItemProps> = memo(({
    item,
    onPinToggle,
    onDelete,
    renderRightActions,
    onPress,
}) => {
    const swipeableRef = useRef<Swipeable>(null);
    const screenWidth = Dimensions.get('window').width;

    const closeSwipeable = () => {
        swipeableRef.current?.close();
    };

    const rightActions = (progress: any, dragX: any) => {
        const swipeThreshold = screenWidth * 0.5;
        let initialTrans = dragX.interpolate({
            inputRange: [0, screenWidth * 1],
            outputRange: [0, screenWidth * 1],
            extrapolate: 'clamp',
        });

        if (initialTrans.__getValue() > swipeThreshold) {
            closeSwipeable();
            onDelete(item.chat_id);
        }

        return (
            <LinearGradient
                colors={[colors.blue, colors.blue]}
                style={styles.actionContainer}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            >
                <View style={[styles.iconContainer, { alignItems: "flex-end" }]}>
                    <Pin />
                </View>
            </LinearGradient>
        );
    };

    const leftActions = (progress: any, dragX: any) => {
        const swipeThreshold = screenWidth * 0.5;
        let initialTrans = dragX.interpolate({
            inputRange: [0, screenWidth * 1],
            outputRange: [0, screenWidth * 1],
            extrapolate: "clamp"
        });

        if (initialTrans.__getValue() > swipeThreshold) {
            closeSwipeable();
            onDelete(item.chat_id);
        }

        return (
            <LinearGradient
                colors={[colors.blue, '#222222']}
                style={styles.actionContainer}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            >
                <View style={styles.iconContainer}>
                    <Pin />
                </View>
            </LinearGradient>
        );
    };

    return (
        <Swipeable
            ref={swipeableRef}
            onSwipeableWillOpen={(direction) => {
                if (direction === 'right' && item?.pinned) {
                    closeSwipeable();
                } else if (direction === 'left') {
                    closeSwipeable();
                    onPinToggle(item.chatId);
                }
            }}
            renderLeftActions={leftActions}
            renderRightActions={item?.pinned ? rightActions : renderRightActions}
            overshootRight={false}
            key={item.id}
            containerStyle={{ marginBottom: hp(1) }}
        >
            <Pressable onPress={onPress}>
                <View style={styles.item}>
                    <View style={styles.row}>
                        <Image
                            source={item?.photo ? { uri: item.photo } : images.profilePlaceholder}
                            style={styles.image}
                        />
                        <View style={styles.textContainer}>
                            <View style={styles.header}>
                                <AppText variant={Variant.bodySemiBold}>{item?.name}</AppText>
                                <AppText color={colors.textGray}>
                                    {truncateText(getLastMessage(item?.lastMessage) || "", 32)}
                                </AppText>
                            </View>
                            <View style={styles.timeContainer}>
                                <AppText color={colors.primary} variant={Variant.caption} style={{ marginBottom: hp(1) }}>
                                    {item?.chatType}
                                </AppText>
                                <AppText variant={Variant.smallCaption} style={styles.timeText}>
                                    {item?.timestamp ? formatTimeAMPM(item.timestamp) : "12:00"}
                                </AppText>
                                {item?.pinned && <Pinned />}
                            </View>
                        </View>
                    </View>
                </View>
            </Pressable>
        </Swipeable>
    );
});

const styles = StyleSheet.create({
    item: {
        backgroundColor: colors.white,

        borderRadius: 10,
        zIndex: 2,
        borderWidth: 1,
        borderColor: colors.borderGray2,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    image: {
        width: hp(6.8),
        height: hp(6.8),
        borderBottomLeftRadius: 10,
        borderTopLeftRadius: 10,
    } as ImageStyle,
    textContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: wp(2.5),
        flex: 1,
    } as ViewStyle,
    header: {
        gap: 5,
    } as ViewStyle,
    timeContainer: {
        justifyContent: 'center',
        alignItems: 'flex-end',
    } as ViewStyle,
    timeText: {
        color: colors.textGray,
    } as ViewStyle,
    actionContainer: {
        flex: 1,
        justifyContent: 'center',
        borderRadius: 11,
    } as ViewStyle,
    iconContainer: {
        paddingHorizontal: wp(4.4),
        zIndex: 1,
    } as ViewStyle,
});

export default RenderSwipeableItem;
