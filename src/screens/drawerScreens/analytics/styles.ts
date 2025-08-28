import { colors, hp, wp } from "@/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({

    aiGenerateButton: {
        borderWidth: 1,
        borderColor: colors.borderGray2,
        borderRadius: 4,
        paddingVertical: hp(0.4),
        paddingHorizontal: wp(2),
        flexDirection: "row",
        alignItems: "center",
        gap: wp(1),
    },
    rowBetween: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: hp(1)
    },
    listContainer: {
        gap: hp(2),
        paddingBottom: hp(2)
    }
});