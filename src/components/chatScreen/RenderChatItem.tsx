import React, { useRef, useState } from 'react';
import { StyleSheet, View, Pressable, Image, Text } from 'react-native';
import { AppText } from '@/core';
import { colors, getFontSize, hp, wp } from '@/theme';
import RenderMediaItem from './RenderMediaItem';
import BlurModalView from './BlurModalView';
import { useSelector } from 'react-redux';
import globalStyles from '@/styles/globalStyles';
import images from '@/assets/images';
import { Variant } from '@/core/AppText';
import moment from 'moment';
import MessageFooter from './MessageFooter';
import ChatReplyItem from './ChatReplyItem';
export interface Attachment {
    name?: string;
    type?: string;
    size?: number;
    url?: string;
}
export interface ReplyTo {
    content: string;
    messageId: ChatItem;
    senderName: string;
};
export interface ChatItem {
    _id: string | number | undefined;
    text?: string;
    seenBy?: string[];
    replyTo?: ReplyTo;
    audio?: boolean;
    contentType?: string;
    content?: string;
    attachments?: Attachment[];
    sender?: {
        _id: string | number;
        name?: string;
        profilePic?: string
    }
    createdAt?: string | number;
    chatType?: string;
    sending?: boolean
    lastMessage?: { createdAt?: string | undefined }
    unreadCount?: {
        number: number
        length: number
    }
    members?: [{
        _id: string
        name: string
    }]
    pinned?: boolean
    name?: string
    senderName?: string
}

export interface ModalPosition {
    x?: number;
    y?: number;
    width?: number;
    height?: number;
}

interface RenderChatItemProps {
    item: ChatItem;
    disableBlur?: boolean;
    onPressPaidReply?: () => void;
    sending?: boolean;
    members?: any[];
}


const RenderChatItem: React.FC<RenderChatItemProps> = ({
    item,
    disableBlur,
    sending,
    members
}) => {
    const [showModal, setShowModal] = useState(false);
    const userInfo = useSelector((state: any) => state.auth.userInfo);
    const isSender = item?.sender?._id !== userInfo?.id;
    const [modalPosition, setModalPosition] = useState<ModalPosition>({ x: 0, y: 0 });
    const itemRef = useRef<View>(null);
    const handleLongPress = () => {

        itemRef.current?.measure?.((fx, fy, width, height, px, py) => {
            setModalPosition({ x: px, y: py, height, width: width });
            setShowModal(true);
            console.log("fscxsfdgfsdgfds", fx, py)
        });
    };

    const renderMediaContent = () => {
        const isMedia =
            item?.contentType === 'audio' ||
            item?.contentType === 'image' ||
            item?.contentType === 'file' ||
            item?.contentType === 'video';

        if (isMedia) {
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

    const renderReplyHeader = () =>
        item?.replyTo && (
            <View style={styles.paidReplyHeader}>
                <View style={styles.replyHeaderLeft}>

                    <AppText color={colors.primary} variant={Variant.captionMedium}>
                        {item?.replyTo?.senderName}
                    </AppText>
                    <AppText variant={Variant.smallCaption}>
                        {item?.replyTo?.content}
                    </AppText>
                </View>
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
                    {isSender && <Image source={item?.sender?.profilePic ? { uri: item?.sender?.profilePic } : images.profilePlaceholder} style={globalStyles.senderImage} />}
                    <View>
                        {isSender && <AppText variant={Variant.caption} color={colors.black} style={globalStyles.senderName}>{item?.sender?.name}</AppText>}
                        <ChatReplyItem item={item} />
                        <View

                            style={[styles.messageBubble, {
                                backgroundColor: !isSender ? colors.primary : colors.whiteF2,
                                borderTopLeftRadius: item?.replyTo?.senderName ? 0 : 10, borderTopRightRadius: item?.replyTo?.senderName ? 0 : 10
                            }]}
                        >
                            <AppText color={!isSender ? colors.white : colors.black} style={styles.messageText}>{item?.content}</AppText>
                            <MessageFooter members={members} item={item} isSender={isSender} />
                        </View>
                    </View>


                </View>
            )}
            {(!isSender && item?.sending) && <Text style={{ marginTop: -hp(0.5), marginBottom: hp(1), textAlign: "right", fontStyle: 'italic', color: colors.textGray }}>
                Sending...
            </Text>}

            <BlurModalView
                visible={showModal}
                onClose={() => setShowModal(false)}
                item={item}
                position={modalPosition}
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
        flexDirection: "row",
        gap: wp(2),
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
        padding: wp(2),
        borderRadius: 12,
        minWidth: wp(40),
    },
    paidReplyHeader: {
        backgroundColor: colors.offwhite2,
        borderTopRightRadius: 10,
        borderTopLeftRadius: 10,
        padding: wp(1.5),
        minWidth: wp(40),
    },
    replyHeaderLeft: {
        backgroundColor: colors.grayOverlay2,
        padding: wp(.5),
        borderRadius: 6,
        paddingHorizontal: wp(1.5),
        borderLeftWidth: 1.5,
        borderLeftColor: colors.blue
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

});

export default RenderChatItem;