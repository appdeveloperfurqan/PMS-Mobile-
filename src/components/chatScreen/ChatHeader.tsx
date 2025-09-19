import React from 'react';
import { Pressable, TouchableOpacity, StyleSheet, View } from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { colors, wp } from '@/theme';
import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
import globalStyles from '@/styles/globalStyles';
import { AppText } from '@/core';
import { Variant } from '@/core/AppText';
import { screenNames } from '@/navigation/screenNames';

type RootStackParamList = {
    ChatProfile: undefined;
    [key: string]: any;
};

interface ChatHeaderProps {
    data?: {
        name?: string;
    };
    onPressVideo?: () => void;
}

const ChatHeader: React.FC<ChatHeaderProps> = ({ data, onPressVideo }) => {
    const isPrivate = false;
    const navigation = useNavigation<NavigationProp<RootStackParamList>>();

    return (

        <View
            style={styles.container}
        >
            <Pressable
                onPress={() => navigation.goBack()}
                style={styles.backButton}
            >
                <VectorIcons name={iconLibName.Ionicons} iconName="chevron-back" size={20} color={colors.gray} />
            </Pressable>

            <Pressable
                style={styles.item}
                onPress={() => navigation.navigate(screenNames.CHAT_DETAILS, { item: data })}
            >
                <View style={styles.chatContent}>
                    <View style={[styles.detail, { marginLeft: 10 }]}>
                        <View style={styles.nameRow}>
                            <AppText
                                style={styles.userName}
                                color={colors.black}
                                variant={Variant.regularFontSemiBold}
                            >
                                {data?.name?.toUpperCase() ?? 'Furqan Hameed'}
                            </AppText>
                        </View>
                        <AppText variant={Variant.caption} color={colors.textGray}>Tap to see details</AppText>
                    </View>

                    <View style={styles.callIcons}>
                        <TouchableOpacity onPress={onPressVideo}>
                            <VectorIcons name={iconLibName.AntDesign} iconName="videocamera" size={20} color={colors.blue} />
                        </TouchableOpacity>
                        <TouchableOpacity>
                            <VectorIcons name={iconLibName.Feather} iconName="phone" size={20} color={colors.blue} />
                        </TouchableOpacity>
                    </View>
                </View>
            </Pressable>
        </View>
    );
};

export default ChatHeader;

const styles = StyleSheet.create({
    container: {
        // paddingRight: 15,
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        shadowColor: 'black',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.12,
        shadowRadius: 12,
        borderBottomColor: colors.offwhite3,
        borderBottomWidth: 1,

    },
    backButton: {
        padding: 5,
        borderRadius: 8,
        marginLeft: wp(2.2),
        // backgroundColor: colors.white,

        marginBottom: 15
    },
    chatContent: {
        flex: 1,
        paddingBottom: 15,
        ...globalStyles.rowJustify,
        alignItems: 'center',
    },
    detail: {
        justifyContent: 'center',
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    userName: {
        fontSize: 14,
    },
    onlineText: {
        color: '#2dd734',
    },
    item: {
        flex: 1,
        ...globalStyles.rowJustify,
        alignItems: 'center',
    },
    callIcons: {
        ...globalStyles.rowJustify,
        alignItems: 'center',
        width: wp(15.5),
        marginRight: wp(4),
    },
});
