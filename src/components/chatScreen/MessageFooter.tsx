import React from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import AppText, { Variant } from '@/core/AppText';
import { colors, getFontSize, hp, iconLibName, wp } from '@/theme';
import VectorIcons from '@/theme/vectorIcon';
import moment from 'moment';
import { ChatItem } from './RenderChatItem';
import globalStyles from '@/styles/globalStyles';

interface MessageFooterProps {
    item: ChatItem;
    isSender: boolean;
}

const MessageFooter: React.FC<MessageFooterProps> = ({ item, isSender }) => {
    const isMedia = ['audio', 'image', 'file', 'video'].includes(item?.contentType || '');

    return (
        <View style={styles.container}>

            {isMedia && !!item?.content && (
                <AppText
                    variant={Variant.smallCaption}
                    color={!isSender ? colors.offwhite2 : colors.gray}
                    style={styles.caption}
                >
                    {item.content}
                </AppText>
            )}

            <View style={styles.footerRow}>
                <AppText
                    style={styles.time}
                   color={!isSender ? colors.offwhite2 : colors.gray}
                    variant={Variant.caption}
                >
                    {moment(item?.createdAt).format('hh:mm A')}
                </AppText>

                {!isSender && (
                    <View style={styles.statusIcon}>
                        {item?.sending ? (
                            <ActivityIndicator color={colors.whiteF2} size="small" />
                        ) : (
                            <VectorIcons
                                name={iconLibName.Octicons}
                                iconName="check"
                                size={wp(3)}
                                color={colors.whiteFA}
                            />
                        )}
                    </View>
                )}
            </View>
        </View>
    )
}

export default MessageFooter

const styles = StyleSheet.create({
    container: {
        width: '100%',
        marginTop: hp(0.5),
    },
    caption: {
        fontSize: getFontSize(12),
        marginBottom: hp(0.3),
    },
    footerRow: {
        ...globalStyles.flexRow,
        justifyContent: 'flex-end',
        gap: wp(1),
    },
    time: {
        fontSize: getFontSize(10),
    },
    statusIcon: {
        marginBottom: hp(0.3),
    },
})