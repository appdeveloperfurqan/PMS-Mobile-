import { colors, hp } from "@/theme";
import { add } from "lodash";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    form: {
        marginTop: hp(1),
    },
    footer: {
        // marginTop: hp(1),
        marginBottom: hp(4),
        alignItems: "center",

    },
    button: {
        marginTop: hp(2),
        width: "100%",
    },
    skillTag: {
        padding: hp(0.6),
        borderRadius: hp(0.8),
        borderColor: colors.borderGray,
        borderWidth: 1,
        marginRight: hp(0.5),
        marginBottom: hp(0.5),
    },
    addButton: {
        height: hp(6),
        width: hp(6),
        borderRadius: hp(1),
        backgroundColor: colors.blue,
        alignItems: "center",
        justifyContent: "center",
    }
})