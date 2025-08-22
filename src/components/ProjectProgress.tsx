import React from "react";
import { View, StyleSheet } from "react-native";
import { colors, hp, wp } from "@/theme";
import AppText, { Variant } from "@/core/AppText";
import globalStyles from "@/styles/globalStyles";
import { CalendarWhite, CheckGreen, LaoderIcon, UsersWhite } from "@/assets/svg";

interface ProjectProgressProps {
    item: any;
    progress?: boolean;
    users?: boolean;
    calendar?: boolean
    check?: boolean
}

const ProjectProgress: React.FC<ProjectProgressProps> = ({ item, progress, users, calendar, check }) => {
    return (
        <View style={styles.container}>
            <View style={styles.innerBox}>
                <View style={styles.headerRow}>
                    <View>
                        <AppText variant={Variant.title}>{`${item?.progress || 65}%`}</AppText>
                        <AppText color={colors.textGray} variant={Variant.body}>
                            Progress
                        </AppText>
                    </View>
                    <View style={[styles.iconCircle, { backgroundColor: check ? colors.bgGreen : colors.blue }]} >
                        {
                            progress ?
                                <LaoderIcon height={wp(5)} width={wp(5)} /> :
                                users ?
                                    <UsersWhite height={wp(5)} width={wp(5)} /> :
                                    calendar ?
                                        <CalendarWhite height={wp(5)} width={wp(5)} /> :
                                        check ?
                                            <CheckGreen height={wp(5)} width={wp(5)} /> :
                                            null
                        }
                    </View>
                </View>
                {
                    progress &&
                    <View style={globalStyles.progressBg}>
                        <View style={[globalStyles.progressFill, { width: `${item?.progress || 65}%` }]} />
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
