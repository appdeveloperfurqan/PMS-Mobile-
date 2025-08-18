import React from 'react';
import { Pressable, TouchableOpacity, StyleSheet, View } from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { colors, wp } from '@/theme';
import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
import globalStyles from '@/styles/globalStyles';
import { AppText } from '@/core';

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
            style={[
                styles.container,
                { backgroundColor: isPrivate ? colors.offwhite1 : undefined },
            ]}
        >
            <TouchableOpacity
                onPress={() => navigation.goBack()}
                style={styles.backButton}
            >
                <VectorIcons name={iconLibName.AntDesign} iconName="arrowleft" size={20} color={colors.white} />
            </TouchableOpacity>

            <Pressable
                style={styles.item}
                onPress={() => navigation.navigate('ChatProfile')}
            >
                <View style={styles.chatContent}>
                    <View style={[styles.detail, { marginLeft: 10 }]}>
                        <View style={styles.nameRow}>
                            <AppText
                                style={styles.userName}
                            >
                                {data?.name ?? 'joy'}
                            </AppText>
                        </View>
                        <AppText style={styles.onlineText}>online</AppText>
                    </View>

                    <View style={styles.callIcons}>
                        <TouchableOpacity onPress={onPressVideo}>
                            <VectorIcons name={iconLibName.AntDesign} iconName="videocamera" size={20} color={colors.white} />
                        </TouchableOpacity>
                        <TouchableOpacity>
                            <VectorIcons name={iconLibName.AntDesign} iconName="mic" size={20} color={colors.white} />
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
        paddingRight: 15,
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        shadowColor: 'black',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.12,
        shadowRadius: 12,
    },
    backButton: {
        paddingVertical: 10,
        paddingHorizontal: wp(4.2),
    },
    chatContent: {
        flex: 1,
        paddingVertical: 15,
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
        color: colors.white,
        fontWeight: '500',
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
        width: wp(16.5),
    },
});
