import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { AppText } from '@/core';
import images from '@/assets/images';
import { truncateText } from '@/utilities/helperFunctions';
import { colors, getFontSize, hp, wp } from '@/theme';
import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
import { image1 } from '@/utilities/dummyData';

type Contact = {
    contactName: string;
};

type Message = {
    text?: string;
    contact?: Contact[];
    media?: boolean;
    location?: boolean;
    reply_for?: boolean;
    mediaType?: string;
};

interface ReplyCardProps {
    username: string;
    message: Message;
    onClose: () => void;
}

const ReplyCard: React.FC<ReplyCardProps> = ({ username, message, onClose }) => {

    return (
        <View style={styles.container}>
            <View style={styles.messageContainer}>
                {message.mediaType == "image" ? (
                    <View style={styles.row}>
                        <View>
                            <AppText style={styles.username}>@{username}</AppText>
                            <AppText style={styles.message}>
                                {truncateText(message?.text ?? "", 30)}
                            </AppText>
                        </View>
                        <Image source={{ uri: image1 }} style={styles.dpImage} />
                    </View>
                ) : (
                    <>
                        <AppText style={styles.username}>@{username}</AppText>
                        <AppText color={colors.black} style={styles.message}>
                            {truncateText(message?.text ?? "", 30)}
                        </AppText>
                    </>
                )}
            </View>

            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                <VectorIcons name={iconLibName.AntDesign} iconName="close" size={20} color={colors.gray} />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: colors.offwhite2,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
        padding: 10,
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    messageContainer: {
        flexDirection: 'column',
        flex: 1,
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: wp(0.5),
    },
    username: {
        color: colors.blue,
        fontWeight: 'bold',
        fontSize: getFontSize(16),
        marginBottom: 4,
    },
    message: {
        fontSize: getFontSize(13),
    },
    dpImage: {
        resizeMode: 'cover',
        opacity: 0.8,
        width: 40,
        height: 40,
        borderRadius: 10,
        backgroundColor: colors.gray,
    },
    mapContainer: {
        borderRadius: 5,
        overflow: "hidden",
    },
    closeButton: {
        padding: 5,
    },
    priceTag: {
        justifyContent: "center",
        alignItems: "center",
        padding: hp(0.5),
        paddingHorizontal: hp(1.5),
        backgroundColor: colors.green,
        borderRadius: hp(2),
    },
});

export default ReplyCard;
