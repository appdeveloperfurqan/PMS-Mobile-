import React, { useMemo, useRef } from 'react';
import { Dimensions, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';
import { BlurView } from '@react-native-community/blur';
// import EmojiSelector, { Categories } from 'react-native-emoji-selector'
import globalStyles from '@/styles/globalStyles';
import { colors, hp, wp } from '@/theme';
import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
import { AppText, RbSheetComponet } from '@/core';
import { Variant } from '@/core/AppText';
import { CopyIcon, EditIcon, ForwardIcon, InfoIcon, ReplyIcon } from '@/assets/svg';
import { BlurModalViewProps } from '@/navigation/types';
import RenderChatItem from './RenderChatItem';
import { RbSheetRef } from '@/core/RbSheetComponet';

const BlurModalView: React.FC<BlurModalViewProps> = ({
    visible,
    onClose,
    item,
    editEnable,
    alreadyStarred,
    starredmsg,
    position,
    isSender,
    onEdit,
    addReaction,
    onInfoPress,
    onForwardPress,
    onEmojiSelect,
    onReplyPress
}) => {
    const screenHeight = Dimensions.get('window').height
    const remainingHeight = screenHeight - (position?.y + position?.height)
    const ReactionEmoji: string[] = ['😍', '😂', '😢', '😡', '👍']
    const handleCopyToClipboard = (data?: string) => {
        console.log('data', data);
        Clipboard.setString('' + data);
        onClose?.();
    }
    const calculatedTop = useMemo(() => {
        return remainingHeight < 400
            ? screenHeight - 360 - position?.height
            : position?.y < 110
                ? 110
                : position?.y - 52;
    }, [remainingHeight, position, screenHeight]);

    const options = useMemo(
        () => [
            {
                text: alreadyStarred ? 'Remove Star' : 'Mark with Star',
                icon: <VectorIcons color={colors.white} name={iconLibName.Feather} iconName='star' size={wp(4)} />,
                call: starredmsg,
            },
            { text: 'Forward', icon: <ForwardIcon />, call: undefined },
            { text: 'Copy', icon: <CopyIcon />, call: () => handleCopyToClipboard(item?.content) },
            { text: 'Reply', icon: <ReplyIcon />, call: onReplyPress },
            ...(editEnable ? [{ text: 'Edit', icon: <EditIcon />, call: onEdit }] : []),
            ...(!isSender ? [{ text: 'Info', icon: <InfoIcon />, call: undefined }] : []),
        ],
        [editEnable, alreadyStarred, onEdit, starredmsg],
    );

    const filteredOptions = item?.type === 'receive' ? options.slice(0, 5) : options;

    const handleOptions = (text: string, call?: () => void) => {
        switch (text) {
            case "Info":
                onInfoPress?.()
                break
            case "Forward":
                onForwardPress?.()
                break
            case "Copy":
                if (item?.content) {
                    handleCopyToClipboard(item?.content)
                }
                break
            default:
                if (call) {
                    call()
                }
                break;
        }

        onClose?.()
    }

    return (
        <Modal animationType="fade" transparent visible={visible} onRequestClose={onClose}>
            <Pressable onPress={onClose} style={styles.centeredView}>
                <BlurView
                    style={styles.blurViewStyle}
                    blurRadius={10}
                    blurAmount={10}
                    blurType={'dark'}
                    overlayColor={colors.grayOverlay}
                />

                <View style={[styles.emojiWrapper, { top: calculatedTop }]}>
                    <View style={{ width: wp(57) }}>
                        <View
                            style={[
                                styles.emojiContainer,
                                { left: item?.type === 'send' ? undefined : 0 },
                            ]}
                        >
                            {ReactionEmoji.map((emoji, index) => (
                                <Pressable key={index} onPress={() => {
                                    addReaction(emoji);
                                    onClose();
                                }}>
                                    <Text style={styles.emoji}>{emoji}</Text>
                                </Pressable>
                            ))}
                            {/* <Pressable onPress={() => emojiRef.current?.open()}>
                                <VectorIcons
                                    name={iconLibName.Ionicons}
                                    iconName="add-circle-outline"
                                    size={wp(5)}
                                    color={colors.white}
                                />
                            </Pressable> */}

                        </View>
                    </View>

                    <RenderChatItem item={item} disableBlur={true} />

                    <View
                        style={[
                            styles.optionsContainer,
                            { left: item?.type === 'send' ? undefined : 0 },
                        ]}
                    >
                        {filteredOptions.map(({ text, icon: Icon, call }, index) => (
                            <View key={index} style={styles.option}>
                                <Pressable style={styles.optionButton} onPress={() => handleOptions(text, call)}>
                                    {Icon}
                                    <AppText color={colors.white} variant={Variant.caption} style={styles.optionText}>
                                        {text}
                                    </AppText>
                                </Pressable>
                                {index !== filteredOptions.length - 1 && (
                                    <View style={styles.optionDivider} />
                                )}
                            </View>
                        ))}
                    </View>
                </View>
            </Pressable>

            {/* <RbSheetComponet height={hp(35)} bgColor={colors.grayBg} ref={emojiRef}>
                <View style={[globalStyles.container, { padding: hp(1) }]}>
                    <EmojiSelector
                        category={Categories.emotion}
                        onEmojiSelected={handleEmojiSelect}
                        columns={8}
                        showSectionTitles={false}
                        showSearchBar={false}

                    />
                </View>
            </RbSheetComponet> */}

        </Modal>
    )
}

export default BlurModalView

const styles = StyleSheet.create({
    centeredView: {
        ...globalStyles.container,
    },
    blurViewStyle: {
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        right: 0,
    },
    emojiWrapper: {
        position: 'absolute',
        left: 0,
        right: 0,
        paddingHorizontal: wp(2),
    },
    emojiContainer: {
        ...globalStyles.flexRow,
        backgroundColor: colors.grayBlur,
        padding: 5,
        borderRadius: 10,
        overflow: 'hidden',
    },
    emoji: {
        marginLeft: 3,
        padding: 6,
        fontSize: 18,
    },
    optionsContainer: {
        alignItems: 'center',
        backgroundColor: colors.grayBlur,
        padding: 5,
        borderRadius: 10,
        width: wp(42),
        left: 30,
    },
    option: {
        width: wp(36),
        justifyContent: 'center',
    },
    optionButton: {
        flexDirection: 'row',
        columnGap: 5,
        margin: 15,
    },
    optionText: {
        marginLeft: 5,
    },
    optionDivider: {
        height: 1,
        width: '100%',
        backgroundColor: colors.whiteF2,
        opacity: 0.5,
    },
})
