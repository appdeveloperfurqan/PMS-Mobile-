import React from "react";
import { StyleSheet, View } from "react-native";
import { AppText } from "@/core";
import { colors, wp, hp } from "@/theme";
import { Variant } from "@/core/AppText";
import globalStyles from "@/styles/globalStyles";
import { CalendarBlack } from "@/assets/svg";

interface TimelineItem {
    label: string;
    completed?: boolean; // ✅ optional flag for completion
}

interface ProjectTimelineProps {
    items: TimelineItem[];
}

const ProjectTimeline: React.FC<ProjectTimelineProps> = ({ items }) => {
    return (
        <View
            style={[
                globalStyles.flexRowGap,
                { alignItems: "flex-start", marginTop: hp(1) },
            ]}
        >
            {/* Left Icon */}
            <CalendarBlack height={wp(4)} width={wp(4)} />

            {/* Right Content */}
            <View>
                <AppText color={colors.textGray} variant={Variant.caption}>
                    Created, Start and End date
                </AppText>

                <View style={styles.timelineContainer}>
                    <View style={styles.timelineRow}>
                        {/* Left timeline column */}
                        <View>
                            {items.map((item, index) => (
                                <View key={`dot-${index}`} style={styles.timelineLeft}>
                                    <View
                                        style={[
                                            styles.dot,
                                            {
                                                backgroundColor: item.completed
                                                    ? colors.primary
                                                    : colors.white,
                                                borderWidth: item.completed ? 0 : 1,
                                                borderColor: colors.primary,
                                            },
                                        ]}
                                    />

                                    {index !== items.length - 1 && (
                                        <View
                                            style={[
                                                styles.line,
                                                {
                                                    backgroundColor: item.completed
                                                        ? colors.primary
                                                        : colors.borderGray2,
                                                },
                                            ]}
                                        />
                                    )}
                                </View>
                            ))}
                        </View>


                        <View style={styles.textColumn}>
                            {items.map((item, index) => (
                                <AppText
                                    key={`text-${index}`}
                                    style={styles.timelineText}
                                    variant={Variant.caption}
                                    color={colors.black}
                                >
                                   {item.label}
                                </AppText>
                            ))}
                        </View>
                    </View>
                </View>
            </View>
        </View>
    );
};

export default ProjectTimeline;

const styles = StyleSheet.create({
    timelineContainer: {
        marginTop: hp(1.5),
    },
    timelineRow: {
        flexDirection: "row",
    },
    timelineLeft: {
        alignItems: "center",
        marginRight: wp(2),
        width: wp(4),
    },
    dot: {
        width: wp(2),
        height: wp(2),
        borderRadius: wp(1),
    },
    line: {
        height: hp(3),
        width: 1,
        marginTop: 2,
    },
    textColumn: {
        flex: 1,
        alignItems: "flex-start",
        justifyContent: "flex-start",
    },
    timelineText: {
        alignSelf: "flex-start",
        marginTop: hp(1),
        height: hp(3),
        top: -wp(3),
        width: wp(70),
    },
});
