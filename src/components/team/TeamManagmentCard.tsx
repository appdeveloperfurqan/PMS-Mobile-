import React from "react";
import { StyleSheet, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { AppText, Pressable, Scrollable } from "@/core";
import { colors, wp, hp, getFontSize } from "@/theme";
import globalStyles from "@/styles/globalStyles";
import { CalendarGray, CheckGray, ClockGray, SprintIcon, UserGray } from "@/assets/svg";
import { Variant } from "@/core/AppText";
import { getStatusColor, truncateText } from "@/utilities/helperFunctions";
import { screenNames } from "@/navigation/screenNames";
import InfoRow from "../InfoRow";
import ProgressBar from "../ProgressBar";
import VectorIcons, { iconLibName } from "@/theme/vectorIcon";
import images from "@/assets/images";
import { Image } from "react-native";
import TagCard from "../projectDetails/TagCard";
import moment from "moment";

// ---------- Types ----------
interface TaskManagmentCardProps {
    item: any,
    onPress?: (item: any) => void;
    onPressBar?: () => void
}

// ---------- Component ----------
const TeamManagmentCard: React.FC<TaskManagmentCardProps> = ({ item, onPress, onPressBar }) => {
    const navigation = useNavigation<any>();
    const joinDate = moment(item?.joinDate).format("MMM D, YYYY");
    const handlePress = () => {
        if (onPress) {
            onPress(item);
        } else {
            navigation.navigate(screenNames.PROJECT_DETAILS, { item });
        }
    };
    return (
        <Pressable onPress={handlePress} style={styles.card} activeOpacity={0.8}>
            {/* Header */}
            <View style={styles.rowBetween}>
                <View style={styles.row}>
                    <Image
                        source={item?.avatar ? { uri: item?.avatar } : images.profilePlaceholder}
                        style={styles.image}
                    />
                    <View style={styles.textContainer}>
                        <View style={globalStyles.flexRowGap}>
                            <AppText color={colors.black} variant={Variant.body}>
                                {item?.name}
                            </AppText>
                        </View>
                        <AppText variant={Variant.caption} color={colors.textGray}>
                            {item?.bio ? truncateText(item?.bio, 25) : 'No bio'}
                        </AppText>
                    </View>
                </View>
                <View style={[globalStyles.flexRowGap, { alignItems: 'flex-start' }]}>
                    <TagCard label={'Active'} bgColor={colors.bgGreen} textColor={colors.green} />
                    <Pressable onPress={() => onPressBar?.()}>
                        <VectorIcons name={iconLibName.MaterialIcons} iconName="more-vert" size={wp(5)} color={colors.textGray} />
                    </Pressable>
                </View>
            </View>

            {/* Description */}
            <View style={styles.descriptionRow}>
                <InfoRow icon={CalendarGray} label={'Join Date'} />
                <AppText variant={Variant.caption}>{joinDate}</AppText>
            </View>
            <View style={styles.descriptionRow}>
                <View style={globalStyles.flexRowGap}>
                    <AppText color={colors.textGray} variant={Variant.smallCaption}>Role:</AppText>
                    <AppText color={colors.black} variant={Variant.smallCaption}>{item?.role}</AppText>
                </View>
                <View style={globalStyles.flexRowGap}>
                    <AppText color={colors.textGray} variant={Variant.smallCaption}>Department:</AppText>
                    <AppText color={colors.black} variant={Variant.smallCaption}>{item?.department}</AppText>
                </View>

            </View>
            {/* Info Rows */}
            <Scrollable horizontal containerStyle={[globalStyles.flexRowGap]}>
                {item?.techStack.map((item: any) => (
                    <TagCard key={item} label={item} borderColor={colors.borderGray} />
                ))}
            </Scrollable>
        </Pressable>
    );
};

export default TeamManagmentCard;


const styles = StyleSheet.create({
    card: {
        borderWidth: 1,
        borderColor: colors.borderGray,
        borderRadius: wp(4),
        padding: wp(3),
        gap: hp(1),
    },
    rowBetween: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: 'flex-start',
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
    },
    image: {
        width: hp(5),
        height: hp(5),
        borderRadius: hp(2.5),
    },
    textContainer: {
        paddingHorizontal: wp(2),
        // flex: 1,
        gap: hp(0.5),
    },
    descriptionRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: wp(2),
        marginVertical: hp(0.5),
    },
});
