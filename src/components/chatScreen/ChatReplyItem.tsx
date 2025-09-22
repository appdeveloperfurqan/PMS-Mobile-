import React from "react";
import { View, StyleSheet, Image } from "react-native";
import { useSelector } from "react-redux";
import { colors, hp, wp } from "@/theme";
import globalStyles from "@/styles/globalStyles";
import { ChatItem } from "./RenderChatItem";
import { AppText } from "@/core";
import { Variant } from "@/core/AppText";
import Video from "react-native-video";
import { truncateText } from "@/utilities/helperFunctions";

interface ChatReplyItemProps {
    item?: ChatItem | null;
}

const ChatReplyItem: React.FC<ChatReplyItemProps> = ({ item }) => {
    const userInfo = useSelector((state: any) => state.auth.userInfo);

    if (!item?.replyTo) return null;

    const isCurrentUser = item?.sender?._id === userInfo.id;
    const senderName = isCurrentUser ? "You" : item?.replyTo.senderName;
    const { contentType, attachments } = item.replyTo?.messageId ?? {};
    // console.log("item:::::reply", item)
    if (contentType === "image") {
        return (
            <View style={styles.paidReplyHeader}>
                <View style={[styles.replyHeaderLeft, styles.imageReplyContainer]}>
                    <View style={globalStyles.rowJustify}>
                        <View>
                            <AppText color={colors.primary} variant={Variant.captionMedium}>
                                {senderName}
                            </AppText>
                            <AppText variant={Variant.smallCaption}>Photo</AppText>
                        </View>
                        {attachments?.[0]?.url && (
                            <Image
                                source={{ uri: attachments[0].url }}
                                style={styles.replyImage}
                            />
                        )}
                    </View>
                </View>
            </View>
        );
    }
    if (contentType === "video") {
        return (
            <View style={styles.paidReplyHeader}>
                <View style={[styles.replyHeaderLeft, styles.imageReplyContainer]}>
                    <View style={globalStyles.rowJustify}>
                        <View>
                            <AppText color={colors.primary} variant={Variant.captionMedium}>
                                {senderName}
                            </AppText>
                            <AppText variant={Variant.smallCaption}>Video</AppText>
                        </View>
                        {attachments?.[0]?.url && (
                            <View style={[styles.replyImage, { overflow: "hidden" }]}>
                                <Video
                                    source={{ uri: attachments[0].url }}
                                    style={styles.replyImage}
                                    resizeMode="cover"
                                    paused={true}

                                />
                            </View>
                        )}
                    </View>
                </View>
            </View>
        );
    }

    return (
        <View style={styles.paidReplyHeader}>
            <View style={styles.replyHeaderLeft}>
                <AppText color={colors.primary} variant={Variant.captionMedium}>
                    {senderName}
                </AppText>
                <AppText variant={Variant.smallCaption}>
                    {truncateText(item.replyTo.content, 25)}
                </AppText>
            </View>
        </View>
    );
};

export default ChatReplyItem;

const styles = StyleSheet.create({
    paidReplyHeader: {
        backgroundColor: colors.offwhite2,
        borderTopRightRadius: 10,
        borderTopLeftRadius: 10,
        padding: wp(1.5),
        minWidth: wp(40),
    },
    replyHeaderLeft: {
        backgroundColor: colors.grayOverlay2,
        padding: wp(0.5),
        borderRadius: 6,
        paddingHorizontal: wp(1.5),
        borderLeftWidth: 1.5,
        borderLeftColor: colors.blue,
        overflow: "hidden",
        maxHeight: hp(5),
    },
    imageReplyContainer: {
        paddingHorizontal: 0,
        paddingLeft: wp(1.5),
        padding: 0,
    },
    replyImage: {
        width: hp(4.4),
        height: hp(4.4),
        borderRadius: 4,
    },
});
