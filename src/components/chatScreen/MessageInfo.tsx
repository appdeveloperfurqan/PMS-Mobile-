import React, { forwardRef } from 'react';
import {
    Image,
    Pressable,
    StyleSheet,
    View,
    FlatList,
    ListRenderItem,
} from 'react-native';
import { AppText } from '@/core';
import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
import { Variant } from '@/core/AppText';
import { colors, getFontSize, hp, wp } from '@/theme';
import images from '@/assets/images';



// Types
interface MessageInfoItem {
    id: number;
    name: string;
    image: any;
    delivered: boolean;
    seen: boolean;
    time: string;
}

interface MessageInfoProps {
    item: any; 
}

interface ListSectionProps {
    title: string;
    icon: any;
    data: MessageInfoItem[];
    renderItem: ListRenderItem<MessageInfoItem>;
}

const MessageInfo = forwardRef<any, MessageInfoProps>(({ item }, ref) => {
    const data: MessageInfoItem[] = [
        {
            id: 1,
            name: 'John',
            image: images.profilePlaceholder,
            delivered: true,
            seen: true,
            time: '12:00',
        },
        {
            id: 2,
            name: 'Joy Bright',
            image: images.profilePlaceholder,
            delivered: true,
            seen: false,
            time: '12:00',
        },
        {
            id: 3,
            name: 'John',
            image: images.profilePlaceholder,
            delivered: true,
            seen: true,
            time: '12:00',
        },
    ];

    const renderItem: ListRenderItem<MessageInfoItem> = ({ item }) => (
        <View style={styles.infoItem}>
            <View style={styles.infoLeft}>
                <Image source={item.image} style={styles.userImage} />
                <AppText style={styles.userName}>{item.name}</AppText>
            </View>
            <AppText style={styles.timeText}>{item.time}</AppText>
        </View>
    );

    return (

        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Pressable onPress={() => ref && (ref as any)?.current?.close()}>
                    <VectorIcons
                        name={iconLibName.Feather}
                        iconName="chevron-left"
                        size={30}
                        color={colors.white}
                    />
                </Pressable>
                <AppText variant={Variant.subTitle} style={styles.titleText}>
                    Message Info
                </AppText>
                <View />
            </View>

            {/* Message */}
            <View style={styles.messageContainer}>
                <View style={styles.dateBadge}>
                    <AppText color={colors.black} style={styles.dateText}>
                        Today
                    </AppText>
                </View>

            </View>

            {/* Lists */}
            <View style={styles.listContainer}>
                <ListSection
                    title="Read by"
                    icon={<VectorIcons name={iconLibName.Feather} iconName="check" size={20} color={colors.black} />}
                    data={data.filter((i) => i.seen)}
                    renderItem={renderItem}
                />
                <View style={styles.divider} />
                <ListSection
                    title="Delivered by"
                    icon={<VectorIcons name={iconLibName.Feather} iconName="send" size={20} color={colors.black} />}
                    data={data.filter((i) => i.delivered && !i.seen)}
                    renderItem={renderItem}
                />
            </View>
        </View>
    );
});

const ListSection: React.FC<ListSectionProps> = ({
    title,
    icon,
    data,
    renderItem,
}) => (
    <View>
        <View style={styles.sectionHeader}>
            <Image source={icon} style={styles.icon} />
            <AppText style={styles.sectionTitle}>{title}</AppText>
        </View>
        <FlatList
            data={data}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderItem}
        />
    </View>
);

export default MessageInfo;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.secondary,
        marginTop: hp(1),
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 10,
        marginBottom: hp(1.5),
        marginHorizontal: wp(2),
    },
    titleText: {
        fontWeight: '600',
        fontSize: getFontSize(20),
    },
    messageContainer: {
        paddingHorizontal: wp(5),
        paddingTop: hp(2.5),
        backgroundColor: colors.black,
        paddingBottom: hp(4),
    },
    dateBadge: {
        backgroundColor: colors.white,
        padding: hp(0.5),
        borderRadius: hp(2),
        alignSelf: 'center',
        paddingHorizontal: hp(2.5),
    },
    dateText: {
        fontSize: getFontSize(12),
    },
    listContainer: {
        padding: wp(4),
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: hp(1.5),
    },
    icon: {
        width: hp(3),
        height: hp(3),
        borderRadius: hp(4),
        resizeMode: 'contain',
        marginRight: hp(1),
    },
    sectionTitle: {
        fontSize: getFontSize(18),
        fontWeight: '600',
    },
    divider: {
        marginVertical: hp(1.5),
        height: 1,
        backgroundColor: colors.gray,
    },
    infoItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: hp(1.5),
    },
    infoLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    userImage: {
        width: hp(4),
        height: hp(4),
        borderRadius: hp(0.5),
        resizeMode: 'contain',
        marginRight: hp(1),
    },
    userName: {
        fontSize: getFontSize(16),
        fontWeight: '500',
    },
    timeText: {
        fontSize: getFontSize(14),
        fontWeight: '500',
    },
});
