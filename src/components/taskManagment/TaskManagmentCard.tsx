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
}

// ---------- Component ----------
const TaskManagmentCard: React.FC<TaskManagmentCardProps> = ({ project, onPress }) => {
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
                <AppText style={styles.title}>{project.title}</AppText>
                <TagCard label={project.priority} bgColor={statusColor.backgroundColor} />
                <TagCard label={project?.status} bgColor={colors.bgGreen} textColor={colors.green}/>
            </View>

            {/* Description */}
            <View style={styles.descriptionRow}>
                <CheckGray height={wp(4)} width={wp(4)} />
                <AppText variant={Variant.caption}>E-commerce Platform Development</AppText>
            </View>

            {/* Info Rows */}
            <View style={[globalStyles.flexRowGap, { marginBottom: hp(0.5) }]}>
                <InfoRow icon={UserGray} label={assignee} />
                <InfoRow icon={CalendarGray} label={date} />
                <InfoRow icon={ClockGray} label={hours} />
                <InfoRow icon={SprintIcon} label={sprint} />
            </View>

            {/* Progress */}
            <ProgressBar progress={progress} />
        </Pressable>
    );
};

export default TaskManagmentCard;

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
        alignItems: "center",
    },
    title: {
        fontSize: getFontSize(15),
        fontWeight: "600",
        color: colors.black,
        flex: 1,
        marginRight: wp(2),
    },
    descriptionRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: wp(2),
        marginVertical: hp(0.5),
    },
});
