import React from "react";
import { StyleSheet, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { AppText, Pressable } from "@/core";
import { colors, wp, hp, getFontSize } from "@/theme";
import globalStyles from "@/styles/globalStyles";
import { CalendarGray, CheckGray, ClockGray, UserGray } from "@/assets/svg";
import { Variant } from "@/core/AppText";
import { screenNames } from "@/navigation/screenNames";
import TagCard from "../projectDetails/TagCard";
import InfoRow from "../InfoRow";
import { DailyReport } from "@/navigation/types";
import { fonts } from "@/assets/fonts";

interface ReportCardProps {
    report: DailyReport;
    onPress?: (report: DailyReport) => void;
}

const ReportCard: React.FC<ReportCardProps> = ({ report, onPress }) => {
    const navigation = useNavigation<any>()

    const handlePress = () => {
        if (onPress) {
            onPress(report)
        } else {
            navigation.navigate(screenNames.REPORT_DETAIL, { id: report?._id });
        }
    }

    return (
        <Pressable style={styles.card} activeOpacity={0.8} onPress={handlePress}>
            {/* Header */}
            <View style={globalStyles.rowJustify}>
                <AppText style={styles.title}>{report?.title}</AppText>
                <TagCard
                    label={report?.status}
                    bgColor={
                        report?.status === "approved"
                            ? colors.lightGreen
                            : colors.lightBlue
                    }
                    textColor={
                        report?.status === "approved" ? colors.green : colors.blue
                    }
                />
                <TagCard
                    label={report?.type}
                    bgColor={colors.lightRed}
                    textColor={colors.red}
                />
            </View>

            {/* Description */}
            {report?.description && (
                <View style={styles.descriptionRow}>
                    <CheckGray height={wp(4)} width={wp(4)} />
                    <AppText variant={Variant.caption}>{report?.description}</AppText>
                </View>
            )}

            <View style={[globalStyles.rowJustify, { marginBottom: hp(0.5) }]}>
                <InfoRow icon={UserGray} label={report?.userName} />
                <InfoRow
                    icon={CalendarGray}
                    label={new Date(report?.reportDate).toLocaleDateString()}
                />
                <InfoRow icon={ClockGray} label={`${report?.totalHours}h`} />
            </View>
        </Pressable>
    )
}

export default ReportCard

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
        marginRight: wp(2),
    },
    descriptionRow: {
        ...globalStyles.flexRow,
        gap: wp(2),
        marginVertical: hp(0.5),
    },
})