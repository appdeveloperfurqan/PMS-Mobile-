import React from "react";
import { StyleSheet, Task, View } from "react-native";
import { NavigationProp, useNavigation } from "@react-navigation/native";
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
import { fonts } from "@/assets/fonts";
import { TaskManagmentCardProps } from "@/navigation/types";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

export type RootStackParamList = {
    [key: string]: any;
    PROJECT_DETAILS: {
        project: Task
    };
}
type TaskCardNavProp = NativeStackNavigationProp<RootStackParamList, 'PROJECT_DETAILS'>;

const TaskManagmentCard: React.FC<TaskManagmentCardProps> = ({ project, onPress }) => {
    const navigation = useNavigation<TaskCardNavProp>();
    const statusColor = getStatusColor(project.priority)

    const handlePress = () => {
        if (onPress) {
            onPress(project)
        } else {
            navigation.navigate(screenNames.PROJECT_DETAILS, { project })
        }
    }

    return (
        <Pressable style={styles.card} activeOpacity={0.8} onPress={handlePress}>
            {/* Header */}
            <View style={globalStyles.rowJustify}>
                <AppText style={styles.title}>{project.title}</AppText>
                <TagCard label={project.priority} bgColor={statusColor.backgroundColor} />
                <TagCard label={project.status} bgColor={colors.bgGreen} textColor={colors.green} />
            </View>

            {/* Description */}
            <View style={styles.descriptionRow}>
                <CheckGray height={wp(4)} width={wp(4)} />
                <AppText variant={Variant.caption}>{project.description}</AppText>
            </View>

            {/* Info Rows */}
            <View style={styles.iconStyles}>
                <InfoRow icon={UserGray} label={project.assignee?.name ?? "Unassigned"} />
                <InfoRow icon={CalendarGray} label={project.dueDate ? new Date(project.dueDate).toDateString() : "-"} />
                <InfoRow
                    icon={ClockGray}
                    label={`${project.timeTracked}h / ${project.estimatedTime}h`}
                />
                <InfoRow icon={SprintIcon} label={project.category ?? "N/A"} />
            </View>

            {/* Progress */}
            <ProgressBar progress={project.progress ?? 0} />
        </Pressable>
    )
}

export default TaskManagmentCard

const styles = StyleSheet.create({
    card: {
        borderWidth: 1,
        borderColor: colors.borderGray,
        borderRadius: wp(4),
        padding: wp(3),
        gap: hp(1),
    },
    title: {
        flex: 1,
        fontSize: getFontSize(15),
        fontFamily: fonts.medium,
        color: colors.black,
        marginRight: wp(2),
    },
    descriptionRow: {
        ...globalStyles.flexRow,
        gap: wp(2),
        marginVertical: hp(0.5),
    },
    iconStyles: {
        ...globalStyles.flexRowGap,
        marginBottom: hp(0.5),
        flexWrap: 'wrap'
    }
})