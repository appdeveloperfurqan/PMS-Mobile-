import React from "react";
import { StyleSheet, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { AppText, Pressable } from "@/core";
import { colors, wp, hp, getFontSize } from "@/theme";
import globalStyles from "@/styles/globalStyles";
import { CalendarGray, CheckGray, ClockGray, SprintIcon, UserGray } from "@/assets/svg";
import { Variant } from "@/core/AppText";
import { getStatusColor } from "@/utilities/helperFunctions";
import { screenNames } from "@/navigation/screenNames";
import TagCard from "../projectDetails/TagCard";
import InfoRow from "../InfoRow";
import ProgressBar from "../ProgressBar";
import VectorIcons, { iconLibName } from "@/theme/vectorIcon";
import images from "@/assets/images";
import { Image } from "react-native";

// ---------- Types ----------
interface TaskManagmentCardProps {
    project: {
        id: string | number;
        title: string;
        priority: string;
        assignee?: string;
        date?: string;
        hours?: string;
        sprint?: string;
        progress?: number;
    };
    onPress?: (project: any) => void;
    onPressBar?: () => void
}

// ---------- Component ----------
const TeamManagmentCard: React.FC<TaskManagmentCardProps> = ({ project, onPress, onPressBar }) => {
    const navigation = useNavigation<any>();
    const statusColor = getStatusColor(project.priority);

    const handlePress = () => {
        if (onPress) {
            onPress(project);
        } else {
            navigation.navigate(screenNames.PROJECT_DETAILS, { project });
        }
    };
    const {
        title = "Implement user authentication API",
        description = "Complete e-commerce solution with modern UI/UX and advanced features",
        assignee = "John Doe",
        date = "Feb 14",
        hours = "6.5h / 12h",
        sprint = "Sprint 12",
        progress = 65,
        tags = [
            {
                label: "High",
                bgColor: colors.lightRed,
                textColor: colors.red
            },
            {
                label: "In progress",
                bgColor: colors.lightBlue,
                textColor: colors.blue
            },

        ],

    } = {}
    return (
        <Pressable style={styles.card} activeOpacity={0.8} onPress={handlePress}>
            {/* Header */}
            <View style={styles.rowBetween}>
                <View style={styles.row}>
                    <Image
                        source={images.profilePlaceholder}
                        style={styles.image}
                    />
                    <View style={styles.textContainer}>
                        <View style={globalStyles.flexRowGap}>
                            <AppText color={colors.black} variant={Variant.body}>
                                Furqan Hameed
                            </AppText>
                        </View>
                        <AppText variant={Variant.caption} color={colors.textGray}>
                            EMP-007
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
                <AppText variant={Variant.caption}>2022-01-01</AppText>
            </View>
            <View style={styles.descriptionRow}>
                <View style={globalStyles.flexRowGap}>
                    <AppText color={colors.textGray} variant={Variant.smallCaption}>Role:</AppText>
                    <AppText color={colors.black} variant={Variant.smallCaption}>Mobile App Developer</AppText>
                </View>
                <View style={globalStyles.flexRowGap}>
                    <AppText color={colors.textGray} variant={Variant.smallCaption}>Department:</AppText>
                    <AppText color={colors.black} variant={Variant.smallCaption}>Engineering</AppText>
                </View>

            </View>
            {/* Info Rows */}
            <View style={[globalStyles.flexRowGap]}>
                <TagCard label={'React'} borderColor={colors.borderGray} />
                <TagCard label={'Node.js'} borderColor={colors.borderGray} />
                <TagCard label={'Next.js'} borderColor={colors.borderGray} />
                <TagCard label={'Typescript'} borderColor={colors.borderGray} />
            </View>
        </Pressable>
    );
};

export default TeamManagmentCard;

// ---------- Styles ----------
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
