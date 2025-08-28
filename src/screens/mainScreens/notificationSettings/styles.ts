import { colors, hp } from "@/theme";
import { add } from "lodash";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    notificationList: {
        marginVertical: hp(2),
    },
    notificationItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: hp(1),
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
})