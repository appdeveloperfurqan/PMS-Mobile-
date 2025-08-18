import React, { useRef, useState } from 'react';
import { StyleSheet, View, Pressable } from 'react-native';
import { AppText, RbSheetComponet } from '@/core';
import { colors, getFontSize, hp, wp } from '@/theme';
import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
import MediaPreviewSheet from './MediaPreviewSheet';
import { RbSheetRef } from '@/core/RbSheetComponet';
import RenderMediaItem from './RenderMediaItem';
import BlurModalView from './BlurModalView';

export interface ChatItem {
    id: string | number | undefined;
    type: 'send' | 'receive';
    text?: string;
    seenBy?: string[];
    mediaUrl?: string[];
    contact?: boolean;
    reply?: boolean;
    location?: boolean;
    audio?: boolean;
    temporaryText?: boolean;
    document?: boolean;
    poll?: boolean;
    paid_reply?: boolean;
    reply_for?: boolean;
    locked?: boolean;
}

interface User {
    id: string | number;
    name?: string;
}

interface SenderData {
    id: string | number;
    name?: string;
}

interface ModalPosition {
    x: number;
    y: number;
    height?: number;
}

interface RenderChatItemProps {
    item: ChatItem;
    user: User;
    senderData: SenderData;
    disableBlur?: boolean;
    onPressPaidReply?: () => void;
}

const RenderChatItem: React.FC<RenderChatItemProps> = ({
    item,
    user,
    senderData,
    disableBlur,
    onPressPaidReply,
}) => {
    const seenBySender = item?.seenBy?.includes(senderData?.id.toString());
    const isSender = item?.type !== 'send';
    const [showModal, setShowModal] = useState(false);
    const [modalPosition, setModalPosition] = useState<ModalPosition>({ x: 0, y: 0 });
    const itemRef = useRef<View>(null);
    const mediaPreviewRef = useRef<RbSheetRef>(null);
    const handleLongPress = () => {
        itemRef.current?.measure?.((fx, fy, width, height, px, py) => {
            setModalPosition({ x: px, y: py, height });
            setShowModal(true);
        });
    };

    const renderMediaContent = () => {
        if (
            item?.mediaUrl?.[0] ||
            item?.contact ||
            item?.reply ||
            item?.location ||
            item?.audio ||
            item?.temporaryText ||
            item?.document ||
            item?.poll
        ) {
            return (
                <RenderMediaItem
                    item={item}
                    myMsgs={isSender}
                    longPressed={handleLongPress}
                    disableBlur={disableBlur}
                />
            );
        }
        return null;
    };

    const renderPaidReplyHeader = () =>
        item?.paid_reply && (
            <View style={styles.paidReplyHeader}>
                <AppText color={colors.primary} style={styles.username}>
                    @lopezlopez
                </AppText>
                <AppText style={styles.messageText}>
                    Nullam euismod mauris sit amet vehicula dictum!! 😎
                </AppText>
            </View>
        );

    const renderFooter = () => (
        <View style={styles.footer}>
            <AppText color={!isSender ? colors.offwhite2 : colors.textGray} style={styles.messageTime}>12:00 </AppText>
            {!isSender && <VectorIcons name={iconLibName.Octicons} iconName="check" size={wp(4)} color={colors.whiteFA} />}
        </View>
    );

    return (
        <Pressable disabled={disableBlur} ref={itemRef} onLongPress={handleLongPress}>
            {renderMediaContent() || (
                <View
                    style={[
                        styles.messageContainer,
                        isSender ? styles.sentMessage : styles.receivedMessage,
                    ]}
                >
                    {renderPaidReplyHeader()}
                    <View

                        style={[styles.messageBubble, {
                            backgroundColor: !isSender ? colors.primary : colors.whiteF2
                        }]}
                    >
                        <AppText color={!isSender ? colors.white : colors.black} style={styles.messageText}>{item.text}</AppText>
                        {renderFooter()}
                    </View>
                </View>
            )}
            <BlurModalView
                visible={showModal}
                onClose={() => setShowModal(false)}
                item={item}
                position={modalPosition}
            />
            <RbSheetComponet
                ref={mediaPreviewRef}
                height={hp(92)}
                bgColor={colors.secondary}
                children={
                    <MediaPreviewSheet sheetRef={mediaPreviewRef} file={item} />
                }
            />
        </Pressable>
    );
};

const styles = StyleSheet.create({
    messageContainer: {
        maxWidth: '75%',
        borderRadius: 10,
        padding: wp(1),
        marginVertical: hp(0.5),
    },
    sentMessage: {
        alignSelf: 'flex-start',
        minWidth: wp(30),
    },
    receivedMessage: {
        alignSelf: 'flex-end',
        minWidth: wp(30),
    },
    messageBubble: {
        padding: wp(3),
        borderRadius: 12,
    },
    paidReplyHeader: {
        backgroundColor: '#16252C4D',
        borderTopRightRadius: 10,
        borderTopLeftRadius: 10,
        padding: wp(3),
    },
    username: {
        fontSize: getFontSize(16),
        marginBottom: hp(0.6),
    },
    messageText: {
        // color: colors.white,
        fontSize: getFontSize(14),
    },
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'flex-end',
        marginTop: hp(0.5),
        gap: wp(1),
    },
    paidReplyInfo: {
        marginRight: 4,
        marginBottom: -2,
        flexDirection: 'row',
        alignItems: 'center',
    },
    priceText: {
        marginRight: wp(1),
    },
    messageTime: {
        fontSize: getFontSize(11),
    },
    replyBtn: {
        marginTop: hp(1),
        paddingVertical: hp(1),
        backgroundColor: colors.green,
    },
    tickIcon: {
        width: hp(2.1),
        height: hp(1.5),
        resizeMode: 'contain',
        marginLeft: wp(1.5),
    },
});

export default RenderChatItem;
