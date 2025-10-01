import React, { useRef, useState } from 'react';
import { StyleSheet, View, Pressable, Image, Text } from 'react-native';
import { useSelector } from 'react-redux';
import { AppText, RbSheetComponet } from '@/core';
import { colors, getFontSize, hp, wp } from '@/theme';
import RenderMediaItem from './RenderMediaItem';
import BlurModalView from './BlurModalView';
import globalStyles from '@/styles/globalStyles';
import images from '@/assets/images';
import { Variant } from '@/core/AppText';
import { ChatItem, ModalPosition, RenderChatItemProps } from '@/types/types';
import { RbSheetRef } from '@/core/RbSheetComponet';
import ChatReplyItem from './ChatReplyItem';
import MessageFooter from './MessageFooter';
import ChatReactions from './ChatReactions';
import ReactionSheet from './ReactionSheet';
import { useSocket } from '@/providers/socket-context';
import ChatInfoSheet from './ChatInfoSheet';
import ForwardUserSheet from './ForwardUserSheet';
import Forward from './Forward';

const RenderChatItem: React.FC<RenderChatItemProps> = ({
    item,
    disableBlur,
    sending,
    members,
    onReply
}) => {
    const { reactionOnMessage, removeReactionOnMessage } = useSocket()
    const userInfo = useSelector((state: any) => state.auth.userInfo);

    const reactionSheetRef = useRef<RbSheetRef>(null)
    const itemRef = useRef<any>(null);
    const infoRef = useRef<any>(null);
    const forwardRef = useRef<any>(null);
    const [showModal, setShowModal] = useState(false);
    const isSender = item?.sender?._id === userInfo?.id;
    const [modalPosition, setModalPosition] = useState<ModalPosition>({ x: 0, y: 0 });
    const [selectedReactions, setSelectedReactions] = useState([]);
    const [selectedMessage, setSelectedMessage] = useState<ChatItem | null>(null);

    const handleOpenReactionSheet = (reactions: any) => {
        setSelectedReactions(reactions);
        reactionSheetRef.current?.open();
    }

    const handleLongPress = () => {
        itemRef.current?.measure?.((fx: number, fy: number, width: number, height: number, px: number, py: number) => {
            setModalPosition({ x: px, y: py, height, width: width });
            setShowModal(true);
        })
    }

    const renderMediaContent = () => {
        const isMedia =
            item?.contentType === 'audio' ||
            item?.contentType === 'image' ||
            item?.contentType === 'file' ||
            item?.contentType === 'video';

        if (isMedia) {
            return (
                <RenderMediaItem
                    members={members}
                    item={item}
                    myMsgs={isSender}
                    longPressed={handleLongPress}
                    disableBlur={disableBlur}
                />
            )
        }
        return null
    }

    const handleReaction = (emoji: string) => {
        if (!item?._id || !userInfo?.id) return;

        const alreadyReacted = item.reactions?.some(
            (r) => r.userId === userInfo.id && r.emoji === emoji
        );

        if (alreadyReacted) {
            removeReactionOnMessage(item._id, emoji);
        } else {
            reactionOnMessage(item._id, emoji);
        }
    }

    const handleInfoSheet = () => {
        infoRef.current.open()
        setShowModal(false)
    }

    const handleForwardedSheet = (item: ChatItem) => {
        setSelectedMessage(item)
        forwardRef.current.open()
        setShowModal(false)
    }

    return (
        <Pressable disabled={disableBlur} ref={itemRef} onLongPress={handleLongPress}>

            {renderMediaContent() || (
                <View
                    style={[
                        styles.messageContainer,
                        isSender ? styles.sentMessage : styles.receivedMessage,

                    ]}
                >

                    {!isSender && <Image source={item?.sender?.avatar ? { uri: item?.sender?.avatar } : images.profilePlaceholder} style={globalStyles.senderImage} />}
                    <View>
                        {!isSender && <AppText variant={Variant.caption} color={colors.black} style={globalStyles.senderName}>{item?.sender?.name}</AppText>}
                        <ChatReplyItem item={item} />
                        <View

                            style={[styles.messageBubble, {
                                backgroundColor: isSender ? colors.primary : colors.whiteF2,
                                borderTopLeftRadius: item?.replyTo?.senderName ? 0 : 10, borderTopRightRadius: item?.replyTo?.senderName ? 0 : 10
                            }]}
                        >
                            {(isSender && item?.forwardedFrom) && <Forward />}

                            <AppText color={isSender ? colors.white : colors.black} style={styles.messageText}>{item?.content}</AppText>
                            <MessageFooter members={members} item={item} isSender={!isSender} />
                        </View>


                    </View>



                </View>
            )}

            {item?.reactions?.length > 0 &&
                <View style={{ alignSelf: isSender ? 'flex-end' : 'flex-start', marginLeft: isSender ? 0 : wp(12), marginTop: hp(-.7) }}>
                    <ChatReactions item={item} onPressEmoji={handleOpenReactionSheet} />
                </View>
            }

            {(!isSender && item?.sending) && <Text style={{ marginTop: -hp(0.5), marginBottom: hp(1), textAlign: "right", fontStyle: 'italic', color: colors.textGray }}>
                Sending...
            </Text>}

            <BlurModalView
                visible={showModal}
                onClose={() => setShowModal(false)}
                item={item}
                position={modalPosition}
                addReaction={handleReaction}
                onEmojiSelect={handleReaction}
                isSender={isSender}
                onInfoPress={() => handleInfoSheet()}
                onForwardPress={() => handleForwardedSheet(item)}
                onReplyPress={onReply}
            />

            <RbSheetComponet
                ref={reactionSheetRef}
                height={hp(30)}
                bgColor={colors.grayBg}
                children={<ReactionSheet data={selectedReactions} />}
            />

            <RbSheetComponet
                ref={infoRef}
                height={hp(50)}
                bgColor={colors.grayBg}
                children={<ChatInfoSheet data={item?.userSettings} />}
            />

            <RbSheetComponet
                ref={forwardRef}
                height={hp(80)}
                bgColor={colors.grayBg}
                children={<ForwardUserSheet ref={forwardRef} selectedMessage={selectedMessage} />}
            />

        </Pressable>
    )
}

export default RenderChatItem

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
        alignSelf: 'flex-end',
        minWidth: wp(30),
    },
    receivedMessage: {
        alignSelf: 'flex-start',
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
        fontSize: getFontSize(14),
    },
    footer: {
        ...globalStyles.rowCenter,
        alignSelf: 'flex-end',
        marginTop: hp(0.5),
        gap: wp(1),
    },
    paidReplyInfo: {
        marginRight: 4,
        marginBottom: -2,
        ...globalStyles.flexRow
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

})