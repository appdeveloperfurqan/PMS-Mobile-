import { colors, hp, wp } from "@/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({

    footer: {
        marginTop: hp(1),
        marginBottom: hp(4),
        alignItems: "center",

    },
   
    actionButton: {
        borderWidth: 1,
        borderColor: colors.borderGray2,
        borderRadius: 8,
        padding: wp(1),
        paddingHorizontal: wp(2),
        justifyContent: "center"
    },
    checkBox: {
        borderRadius: hp(1.1),
        width: hp(2.2),
        height: hp(2.2),
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 1,
    },
    buttonRow: {
        marginTop: hp(1),
    },
    button: {
        width: "49%",
        height: hp(5.5),
    },
})