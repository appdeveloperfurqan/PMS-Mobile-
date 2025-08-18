import React, { useMemo } from 'react';
import {
    Dimensions,
    Modal,
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { BlurView } from '@react-native-community/blur';
import { isIOS } from '@/utilities/helperFunctions';
import globalStyles from '@/styles/globalStyles';
import { colors, wp } from '@/theme';
import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
import { AppText } from '@/core';
import RenderChatItem from './RenderChatItem';

interface BlurModalViewProps {
    visible: boolean;
    onClose: () => void;
    item: ChatItem
    editEnable?: boolean;
    alreadyStarred?: boolean;
    starredmsg?: () => void;
    position: {
        x: number;
        y: number;
        width: number;
        height: number;
    };
    onEdit?: () => void;
}

const BlurModalView: React.FC<BlurModalViewProps> = ({
    visible,
    onClose,
    item,
    editEnable,
    alreadyStarred,
    starredmsg,
    position,
    onEdit,
}) => {
    const screenHeight = Dimensions.get('window').height;
    const remainingHeight = screenHeight - (position?.y + position?.height);
    const ReactionEmoji = ['😍', '😂', '😢', '😡', '👍'];

    // Calculate top position dynamically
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
                icon: <VectorIcons name={iconLibName.Feather} iconName='star' size={wp(4)} />,
                call: starredmsg,
            },
            { text: 'Forward', icon: <VectorIcons name={iconLibName.Ionicons} iconName='return-up-forward-outline' size={wp(4)} />, call: undefined },
            { text: 'Copy', icon: <VectorIcons name={iconLibName.Ionicons} iconName='copy-outline' size={wp(4)} />, call: undefined },
            { text: 'Reply', icon: <VectorIcons name={iconLibName.Ionicons} iconName='copy-outline' size={wp(4)} />, call: undefined },
            ...(editEnable ? [{ text: 'Edit', icon: <VectorIcons name={iconLibName.Octicons} iconName='reply' size={wp(4)} />, call: onEdit }] : []),
            { text: 'Info', icon: <VectorIcons name={iconLibName.MaterialIcons} iconName='info-outline' size={wp(4)} />, call: undefined },
        ],
        [editEnable, alreadyStarred, onEdit, starredmsg],
    );

    const filteredOptions =
        item?.type === 'receive' ? options.slice(0, 5) : options;

    return (
        <Modal animationType="fade" transparent visible={visible} onRequestClose={onClose}>
            <Pressable onPress={onClose} style={styles.centeredView}>
                <BlurView
                    style={styles.blurViewStyle}
                    blurRadius={10}
                    blurAmount={10}
                    blurType={isIOS ? 'ultraThicMaterialDark' : 'dark'}
                    overlayColor={colors.blue}
                />

                <View
                    style={{
                        position: 'absolute',
                        top: calculatedTop,
                        left: 0,
                        right: 0,
                        paddingHorizontal: wp(2),
                    }}
                >
                    <View style={{ width: wp(57) }}>
                        <View
                            style={[
                                styles.emojiContainer,
                                { left: item?.type === 'send' ? undefined : 0 },
                            ]}
                        >
                            {ReactionEmoji.map((emoji, index) => (
                                <Pressable key={index}>
                                    <Text style={styles.emoji}>{emoji}</Text>
                                </Pressable>
                            ))}
                            <Pressable style={styles.addEmojiButton}>
                                <VectorIcons name={iconLibName.Ionicons} iconName='add-circle-outline' size={wp(4)} />
                            </Pressable>
                        </View>
                    </View>

                    <RenderChatItem item={item} disableBlur />

                    <View
                        style={[
                            styles.optionsContainer,
                            { left: item?.type === 'send' ? undefined : 0 },
                        ]}
                    >
                        {filteredOptions.map(({ text, icon: Icon, call }, index) => (
                            <View key={index} style={styles.option}>
                                <Pressable style={styles.optionButton} onPress={call}>
                                    {Icon}
                                    <AppText variant="caption" style={styles.optionText}>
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
        </Modal>
    );
};

export default BlurModalView;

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
    emojiContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#6E6E6E66',
        padding: 5,
        borderRadius: 10,
        overflow: 'hidden',
    },
    emoji: {
        marginLeft: 3,
        padding: 6,
        fontSize: 18,
    },
    addEmojiButton: {
        paddingHorizontal: 10,
    },
    optionsContainer: {
        alignItems: 'center',
        backgroundColor: '#6E6E6E66',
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
        backgroundColor: colors.gray,
        opacity: 0.5,
    },
});
