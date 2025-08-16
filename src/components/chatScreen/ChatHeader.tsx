import React from 'react';
import { Pressable, TouchableOpacity, StyleSheet, View } from 'react-native';
import Dp from '../../../assets/images/chatImages/Dp.png';
import Back from '../../../assets/images/chatImages/Back.svg';
import VedioIcon from '../../../assets/images/chatImages/VedioIcon.svg';
import Audio from '../../../assets/images/chatImages/audio.svg';
import globalStyles from '../../utilities/globalStyles';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import CustomTextComp from '../CustomTextComp';
import ChatHeaderBackground from './ChatHeaderBackground';
import SafeAreaViewStyle from './SafeAreaViewStyle';
import { colors, wp } from '@/theme';

// Define the shape of your navigation params if available
type RootStackParamList = {
    ChatProfile: undefined;
    [key: string]: any; // fallback for unknown routes
};

interface ChatHeaderProps {
    data?: {
        name?: string;
    };
    onPressVideo?: () => void;
}

const ChatHeader: React.FC<ChatHeaderProps> = ({ data, onPressVideo }) => {
    const isPrivate = false;
    const ContainerView = ChatHeaderBackground;
    const navigation = useNavigation<NavigationProp<RootStackParamList>>();

    return (
        <ContainerView image={Dp}>
            <View
                style={[
                    styles.container,
                    { backgroundColor: isPrivate ? colors.header : undefined },
                ]}
            >
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={styles.backButton}
                >
                    <Back />
                </TouchableOpacity>

                <Pressable
                    style={styles.item}
                    onPress={() => navigation.navigate('ChatProfile')}
                >
                    <View style={styles.chatContent}>
                        <View style={[styles.detail, { marginLeft: 10 }]}>
                            <View style={styles.nameRow}>
                                <CustomTextComp
                                    style={styles.userName}
                                >
                                    {data?.name ?? 'joy'}
                                </CustomTextComp>
                            </View>
                            <CustomTextComp style={styles.onlineText}>online</CustomTextComp>
                        </View>

                        <View style={styles.callIcons}>
                            <TouchableOpacity onPress={onPressVideo}>
                                <VedioIcon />
                            </TouchableOpacity>
                            <TouchableOpacity>
                                <Audio />
                            </TouchableOpacity>
                        </View>
                    </View>
                </Pressable>
            </View>
        </ContainerView>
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
        ...globalStyles.flexRowSpaceBetween,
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
        ...globalStyles.flexRowSpaceBetween,
        alignItems: 'center',
    },
    callIcons: {
        ...globalStyles.flexRowSpaceBetween,
        alignItems: 'center',
        width: wp(16.5),
    },
});
