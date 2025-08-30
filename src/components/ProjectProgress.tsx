import React from "react";
import { View, StyleSheet } from "react-native";
import { colors, hp, wp } from "@/theme";
import AppText, { Variant } from "@/core/AppText";
import globalStyles from "@/styles/globalStyles";
import { CalendarWhite, CheckGreen, LaoderIcon, UsersWhite } from "@/assets/svg";

interface ProjectProgressProps {
    progress?: any;
    users?: boolean;
    calendar?: boolean
    check?: boolean
    bar?: boolean
    Icon?: React.ReactNode;
    label?: string
}

const ProjectProgress: React.FC<ProjectProgressProps> = ({ progress, check, bar, Icon, label = "Lorem Iposum" }) => {
    return (
        <View style={styles.container}>
            <View style={styles.innerBox}>
                <View style={styles.headerRow}>
                    <View>
                        <AppText variant={Variant.title}>{`${progress ?? "0"}`}</AppText>
                        <AppText color={colors.textGray} variant={Variant.caption}>
                            {label}
                        </AppText>
                    </View>
                    <View style={[styles.iconCircle, { backgroundColor: check ? colors.bgGreen : colors.blue }]} >
                        {check && <CheckGreen height={wp(5)} width={wp(5)} />}
                        {Icon && Icon}
                    </View>
                </View>
                {
                    bar &&
                    <View style={[globalStyles.progressBg, { marginTop: hp(.5) }]}>
                        <View style={[globalStyles.progressFill, { width: `${progress || 0}%` }]} />
                    </View>

                }
            </View>
        </View>
    );
};

export default ProjectProgress;

const styles = StyleSheet.create({
    container: {
        ...globalStyles.rowJustify,
        borderWidth: 1,
        borderColor: colors.borderGray2,
        borderRadius: wp(4),
        width: wp(44.5),
    },
    innerBox: {
        padding: wp(3),
        borderRadius: wp(2),
        width: "100%",
    },
    headerRow: {
        ...globalStyles.rowJustify,
        width: "100%",
    },
    iconCircle: {
        height: hp(4.5),
        width: hp(4.5),
        borderRadius: hp(4.25),
        backgroundColor: colors.primary,
        alignItems: "center",
        justifyContent: "center",
    },

});
