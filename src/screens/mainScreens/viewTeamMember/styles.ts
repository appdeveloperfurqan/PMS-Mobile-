import { colors, hp, wp } from "@/theme";
import { add } from "lodash";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    rowBetween: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: 'flex-start',
        marginBottom: hp(4),
        marginTop: hp(1),
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
    },
    image: {
        width: hp(5),
        height: hp(5),
        borderRadius: hp(2.5),
        backgroundColor: colors.borderGray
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
})