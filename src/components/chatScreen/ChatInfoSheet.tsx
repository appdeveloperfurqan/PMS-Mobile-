import React from "react"
import { View, StyleSheet, FlatList, Image } from "react-native"
import { colors, hp, iconLibName, wp } from "@/theme"
import { formatDate } from "@/utilities/helperFunctions"
import images from "@/assets/images"
import { AppText } from "@/core"
import globalStyles from "@/styles/globalStyles"
import { Variant } from "@/core/AppText"
import VectorIcons from "@/theme/vectorIcon"

const ChatInfoSheet = ({ data }: { data: any[] }) => {
    if (!data?.length) return null

    const delivered = data.filter(item => item.deliveredAt && !item.readAt)
    const read = data.filter(item => item.deliveredAt && item.readAt)

    const renderItem = ({ item }: any) => (
        <View style={styles.row}>
            <Image
                source={item?.userImage ? { uri: item?.userImage } : images.profilePlaceholder}
                style={styles.imageStyle}
            />
            <View style={{ flex: 1, marginLeft: wp(2) }}>
                <AppText>{item?.userName || item?.userId}</AppText>
                <AppText variant={Variant.captionMedium} color={colors.textGray}>
                    {item.readAt ? formatDate(item.readAt) : formatDate(item.deliveredAt)}
                </AppText>
            </View>
        </View>
    )

    return (
        <View style={{ padding: hp(1.5) }}>
            {read?.length > 0 && (
                <>
                    <View style={styles.section}>
                        <AppText variant={Variant.bodySemiBold}>Read by</AppText>
                        <VectorIcons
                            name={iconLibName.FontAwesome6}
                            iconName={"check-double"}
                            size={wp(4)}
                            color={colors.primary} />
                    </View>
                    <FlatList
                        data={read}
                        keyExtractor={item => item._id}
                        renderItem={renderItem}
                        scrollEnabled={false}
                    />
                </>
            )}

            {delivered?.length > 0 && (
                <>
                    <View style={[styles.section, { marginTop: hp(2) }]}>
                        <AppText variant={Variant.bodySemiBold}>Delivered to</AppText>
                        <VectorIcons
                            name={iconLibName.FontAwesome6}
                            iconName={"check-double"}
                            size={wp(4)}
                            color={colors.textGray} />
                    </View>
                    <FlatList
                        data={delivered}
                        keyExtractor={item => item._id}
                        renderItem={renderItem}
                        scrollEnabled={false}
                    />
                </>
            )}
        </View>
    )
}

export default ChatInfoSheet

const styles = StyleSheet.create({
    section: {
        marginBottom: hp(1),
        ...globalStyles.rowJustify
    },
    row: {
        ...globalStyles.flexRow,
        marginBottom: hp(1)
    },
    imageStyle: {
        height: wp(10),
        width: wp(10),
        borderRadius: wp(10 / 2),
        backgroundColor: colors.borderGray
    }
})