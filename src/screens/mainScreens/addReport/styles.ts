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
        width: wp(48),
        alignSelf: "flex-start",
        backgroundColor: colors.blue,
        // marginTop: hp(1)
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
        paddingHorizontal: wp(3),
        borderRadius: hp(1),
        flexDirection: "row",
        gap: wp(2),
        backgroundColor: colors.blue,
        alignItems: "center",
        justifyContent: "center",
    }
})