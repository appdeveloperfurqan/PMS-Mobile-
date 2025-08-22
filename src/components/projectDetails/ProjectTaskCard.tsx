import React from "react";
import { StyleSheet, View } from "react-native";
import { AppText, Pressable } from "@/core";
import { colors, wp, hp } from "@/theme";
import { Variant } from "@/core/AppText";
import globalStyles from "@/styles/globalStyles";
import {
    CalendarGray,
    CheckCurved,
    CheckGray,
    CheckGreen,
    PasueCurved,
    UserGray,
} from "@/assets/svg";
import TagCard from "./TagCard";

// ---------- Subcomponents ---------- //

const InfoRow = ({ icon: Icon, label }: { icon: React.FC<any>; label: string }) => (
    <View style={styles.iconRow}>
        <Icon height={wp(4)} width={wp(4)} />
        <AppText color={colors.textGray} variant={Variant.smallCaption}>
            {label}
        </AppText>
    </View>
);

const TagRow = ({ tags }: { tags: { label: string; bgColor: string; textColor: string }[] }) => (
    <View style={[globalStyles.flexRowGap, { gap: wp(1) }]}>
        {tags.map((tag, i) => (
            <TagCard key={i} label={tag.label} bgColor={tag.bgColor} textColor={tag.textColor} />
        ))}
    </View>
);

const ProgressBar = ({ progress }: { progress: string | number }) => (
    <>
        <View style={[globalStyles.rowJustify, styles.summaryRow]}>
            <AppText variant={Variant.caption}>Overall Progress</AppText>
            <AppText color={colors.black} variant={Variant.caption}>
                {progress}%
            </AppText>
        </View>
        <View style={globalStyles.progressBg}>
            <View style={[globalStyles.progressFill, { width: `${65}%` }]} />
        </View>
    </>
);

// ---------- Main Card ---------- //

interface Task {
    title?: string;
    description?: string;
    assignee?: string;
    date?: string;
    hours?: string;
    sprint?: string;
    progress?: number;
    tags?: { label: string; bgColor: string; textColor: string }[];
}

interface TaskCardProps {
    task?: Task;
    onPress?: (task: Task) => void;
}

const ProjectTaskCard: React.FC<TaskCardProps> = ({ task, onPress }) => {
    const {
        title = "Implement user authentication API",
        description = "Complete e-commerce solution with modern UI/UX and advanced features",
        assignee = "John Doe",
        date = "Feb 14",
        hours = "6.5h / 12h",
        sprint = "Sprint 12",
        progress = 65,
        tags = [
            { label: "High", bgColor: colors.lightRed, textColor: colors.red },
            { label: "In progress", bgColor: colors.lightBlue, textColor: colors.blue },
        ],
    } = task || {};

    return (
        <Pressable onPress={() => onPress?.(task!)}>
            <View style={styles.cardContainer}>
                {/* Title + Actions */}
                <View style={globalStyles.rowJustify}>
                    <AppText color={colors.black} variant={Variant.bodyMedium}>
                        {title}
                    </AppText>
                    <View style={globalStyles.flexRowGap}>
                        <PasueCurved height={wp(6)} width={wp(6)} />
                        <CheckCurved height={wp(6)} width={wp(6)} />
                    </View>
                </View>

                {/* Tags */}
                <TagRow tags={tags} />

                {/* Description */}
                <AppText color={colors.textGray} variant={Variant.smallCaption}>
                    {description}
                </AppText>

                {/* Info rows */}
                <View style={globalStyles.flexRowGap}>
                    <InfoRow icon={UserGray} label={assignee} />
                    <InfoRow icon={CalendarGray} label={date} />
                    <InfoRow icon={CalendarGray} label={hours} />
                    <InfoRow icon={CalendarGray} label={sprint} />
                </View>

                {/* Progress */}
                <ProgressBar progress={progress} />
                <AppText color={colors.black} variant={Variant.captionMedium}>
                    Subtasks (2/4)
                </AppText>
                <View style={globalStyles.flexRowGap}>
                    <CheckGreen height={wp(4)} width={wp(4)} />
                    <AppText color={colors.green} variant={Variant.caption}>
                        Set up JWT middleware
                    </AppText>
                </View>
                {
                    [1, 2, 3].map((i) => (
                        <View style={globalStyles.flexRowGap}>
                            <CheckGray height={wp(4)} width={wp(4)} />
                            <AppText color={colors.black} variant={Variant.caption}>
                                Set up JWT middleware
                            </AppText>
                        </View>
                    ))
                }

            </View>
        </Pressable>
    );
};

export default ProjectTaskCard;

// ---------- Styles ---------- //

const styles = StyleSheet.create({
    cardContainer: {
        borderWidth: 1,
        borderColor: colors.borderGray,
        borderRadius: wp(4),
        marginTop: hp(2),
        gap: hp(1),
        padding: wp(3),
    },
    iconRow: {
        ...globalStyles.flexRowGap,
        gap: wp(1),
    },
    summaryRow: {
        width: "100%",
        marginTop: hp(0.2),
    },
});
