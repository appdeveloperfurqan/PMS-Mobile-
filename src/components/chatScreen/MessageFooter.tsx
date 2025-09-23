import React from 'react';
import { View, StyleSheet } from 'react-native';
import AppText, { Variant } from '@/core/AppText';
import { colors, getFontSize, hp, iconLibName, wp } from '@/theme';
import VectorIcons from '@/theme/vectorIcon';
import moment from 'moment';
import { ChatItem } from './RenderChatItem';
import { ActivityIndicator } from 'react-native';

interface MessageFooterProps {
    item: ChatItem;
    isSender: boolean;
}

const MessageFooter: React.FC<MessageFooterProps> = ({ item, isSender }) => {
    return (
        <View style={styles.footer}>
            <AppText
                style={{ fontSize: getFontSize(10), alignItems: "center" }}
                color={!isSender ? colors.offwhite2 : colors.gray}
                variant={Variant.caption}

            >
                {moment(item?.createdAt).format("hh:mm A")}
            </AppText>

            
            {/* {item?.sending && <ActivityIndicator color={colors.whiteF2} size={'small'} />} */}
            {!isSender && (
                <View style={{marginBottom: hp(0.5)}}>
                    <VectorIcons name={iconLibName.Octicons} iconName={item?.sending ? "clock" : "check"} size={wp(3)} color={colors.whiteFA} />
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'flex-end',
        marginTop: hp(0.5),
        gap: wp(1),
    },
    messageTime: {
        fontSize: 12,
        marginRight: 4,
    },
});

export default MessageFooter;
