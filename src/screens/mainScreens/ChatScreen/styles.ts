import globalStyles from "@/styles/globalStyles";
import { colors, getFontSize, wp } from "@/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    chatContainer: {
        flex: 1,
        backgroundColor: colors.whiteFA,
    },
    messagesContainer: {
        flex: 1,
        paddingHorizontal: wp(2.2),
    },
    senderContainer: {

    },
    inputStyle: {
        ...globalStyles.rowCenter,
        width: wp(92),
        alignSelf: 'center',
        paddingRight: wp(1.2),
        backgroundColor: colors.secondary,
    },
    bluredView: {
        ...StyleSheet.absoluteFillObject,
    },
    leftAction: {
        justifyContent: 'center',
    },
    actionText: {
        fontSize: getFontSize(14),
        color: colors.white,
    },
});
