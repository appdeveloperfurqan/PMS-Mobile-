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
    members?: any[]
}

const MessageFooter: React.FC<MessageFooterProps> = ({ item, isSender,members }) => {
    const isMedia = ['audio', 'image', 'file', 'video'].includes(item?.contentType || '');


interface ChatMember {
    userId: string;
  }
  
  interface UserSetting {
    userId: string;
    deliveredAt?: string | null;
    readAt?: string | null;
  }
  
  interface Message {
    userSettings?: UserSetting[];
  }
  
  interface StatusResult {
    status: "sent" | "delivered" | "read";
    icon: string;
    text: string;
    color: string;
  }
  
  function getMessageStatus(
    message: any,
    members: any[],
    // currentUserId: string
  ): StatusResult {
    const otherMemberIds = members
    // .filter((member) => member.userId !== currentUserId)
      ?.map((member) => member.userId);
  
    if (otherMemberIds?.length === 0) {
      return {
        status: "sent",
        icon: "single-tick",
        text: "",
        color: "text-gray-400",
      };
    }
   
    const userSettings = message.userSettings || [];
  
    const readBy = userSettings
      ?.filter((us) => us.readAt && otherMemberIds?.includes(us.userId))
      ?.map((us) => us.userId);
     
    const deliveredTo = userSettings
      ?.filter((us) => us.deliveredAt && otherMemberIds?.includes(us.userId))
      ?.map((us) => us.userId);
  
      if ((readBy?.length ?? 0) >= (otherMemberIds?.length ?? 0)) {
        return {
          status: "read",
          icon: "double-tick-blue",
          text: "Read",
          color: "text-blue-400",
        };
      } else if ((deliveredTo?.length ?? 0) >= (otherMemberIds?.length ?? 0)) {
    
        return {
          status: "delivered",
          icon: "double-tick",
          text: "",
          color: "text-gray-400",
        };
      } else {
      
        return {
          status: "sent",
          icon: "single-tick",
          text: "",
          color: "text-gray-400",
        };
      }
  }
  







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
                    <View style={{ marginBottom: hp(0.5) }}>
                        {getMessageStatus(item, members).status === "sent" ?<VectorIcons name={iconLibName.Octicons} iconName={item?.sending ? "clock" : "check"} size={wp(3)} color={colors.whiteFA} />
                        : getMessageStatus(item, members).status === "delivered" ? <VectorIcons name={iconLibName.FontAwesome6} iconName={item?.sending ? "clock" : "check-double"} size={wp(3)} color={colors.whiteFA} />:
                        <VectorIcons name={iconLibName.FontAwesome6} iconName={item?.sending ? "clock" : "check-double"} size={wp(3)} color={"blue"} />}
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