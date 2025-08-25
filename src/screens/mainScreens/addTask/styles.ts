import { colors, hp, wp } from "@/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    form: {
        marginTop: hp(1),
    },
    footer: {
        marginTop: hp(1),
        marginBottom: hp(4),
        alignItems: "center",

    },
    button: {
        marginTop: hp(2),
        width: "100%",
    },
    input: {
        width: "82%",
        // justifyContent: "center",
        paddingHorizontal: wp(3)
    },
    deleteButton: {
        height: hp(6.2),
        width: hp(6.2),
        borderRadius: hp(1),
        backgroundColor: "#feeceb",
        alignItems: "center",
        justifyContent: "center",
    },
    addTask: {
        width: wp(40),
        alignSelf: "flex-start",
        backgroundColor: colors.blue,
        marginTop: hp(1)
    }
})