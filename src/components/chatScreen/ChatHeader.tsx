import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { colors, hp, wp } from '@/theme';
import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
import globalStyles from '@/styles/globalStyles';
import { AppText, Pressable } from '@/core';
import { Variant } from '@/core/AppText';
import { screenNames } from '@/navigation/screenNames';
import { ChatHeaderProps } from '@/navigation/types';
import { truncateText } from '@/utilities/helperFunctions';
import { useSelector } from 'react-redux';

type RootStackParamList = {
    ChatProfile: undefined;
    [key: string]: any;
};

const ChatHeader: React.FC<ChatHeaderProps> = ({ data, onPressVideo }) => {
    const navigation = useNavigation<NavigationProp<RootStackParamList>>()
const {TypingState,activeChatId}=useSelector((state: any)=>state.chat)
const typingUsers =
  TypingState?.[activeChatId]
    ?.filter((u: any) => u.isTyping) // only active typers
    .map((u: any) => u.username) || [];

console.log(typingUsers,typingUsers[0], "👤 Typing usernames",activeChatId);
    return (
        <View style={styles.container}>

            <View style={globalStyles.flexRowStart}>
                <Pressable onPress={() => navigation.goBack()}>
                    <VectorIcons
                        name={iconLibName.Ionicons}
                        iconName="chevron-back"
                        size={20}
                        color={colors.gray} />
                </Pressable>

                <Pressable
                    style={{ marginLeft: wp(2) }}
                    onPress={() => navigation.navigate(screenNames.CHAT_DETAILS, { item: data })}>
                    <AppText
                        style={styles.userName}
                        color={colors.black}
                        variant={Variant.bodySemiBold}
                    >
                        {truncateText(data?.name?.toUpperCase() ?? '', 44)}
                    </AppText>
                    <AppText variant={Variant.caption} color={colors.textGray}>{typingUsers.length > 0 ? `${typingUsers?.[0]} is Typing...` : "Tap to see details"}</AppText>
                </Pressable>
            </View>

            <View style={styles.callIcons}>
                <Pressable onPress={onPressVideo}>
                    <VectorIcons
                        name={iconLibName.AntDesign}
                        iconName="videocamera"
                        size={20}
                        color={colors.blue} />
                </Pressable>
                <Pressable>
                    <VectorIcons
                        name={iconLibName.Feather}
                        iconName="phone"
                        size={20}
                        color={colors.blue} />
                </Pressable>
            </View>

        </View>
    )
}

export default ChatHeader

const styles = StyleSheet.create({
    container: {
        ...globalStyles.rowStartJustify,
        width: '100%',
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.12,
        shadowRadius: 12,
        borderBottomColor: colors.offwhite3,
        borderBottomWidth: 1,
        paddingHorizontal: wp(4),
        paddingBottom: hp(1.4)
    },
    userName: {
        width: wp(63)
    },
    callIcons: {
        ...globalStyles.rowJustify,
        alignItems: 'center',
        width: wp(15.5),
    }
})