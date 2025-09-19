import React, { FC } from "react";
import { Modal, StyleSheet, View } from "react-native";
import { colors, hp, wp } from "@/theme";
import globalStyles from "@/styles/globalStyles";
import { AppButton, AppText, Pressable } from "@/core";
import { Variant } from "@/core/AppText";

interface LogoutModalProps {
    isVisible: boolean;
    onClose: () => void;
    Icon: React.ReactElement;
    label: string;
    description: string;
    buttonText?: string;
    onPress?: () => void;
    isLoading?: boolean
}

const LogoutModal: FC<LogoutModalProps> = ({
    isVisible,
    onClose,
    Icon,
    label,
    description,
    buttonText = "Logout",
    onPress,
    isLoading
}) => {
    return (
        <Modal
            visible={isVisible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
        >
            <Pressable onPress={onClose} style={styles.overlay}>
                <View style={styles.modalContainer}>
                    <View style={styles.iconContainer}>{Icon}</View>

                    <AppText
                        variant={Variant.regularFontMedium}
                        style={styles.labelText}
                    >
                        {label}
                    </AppText>

                    <AppText
                        color={colors.textGray}
                        variant={Variant.body}
                        style={styles.descriptionText}
                    >
                        {description}
                    </AppText>

                    <View style={styles.buttonRow}>
                        <AppButton
                            onPress={onClose}
                            text="Cancel"
                            secondary
                            textStyle={styles.cancelText}
                            style={styles.cancelButton}
                        />
                        <AppButton
                            onPress={onPress}
                            text={buttonText}
                            isLoading={isLoading}
                            style={styles.confirmButton}
                        />
                    </View>
                </View>
            </Pressable>
        </Modal>
    );
};

export default LogoutModal;

const styles = StyleSheet.create({
    overlay: {
        ...globalStyles.centerContent,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
    },
    modalContainer: {
        width: "90%",
        minHeight: hp(30),
        padding: wp(5),
        borderRadius: hp(2),
        backgroundColor: colors.white,
        alignItems: "center",
        justifyContent: "center",

        // shadow
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    iconContainer: {
        height: hp(6),
        width: hp(6),
        borderRadius: hp(4),
        backgroundColor: colors.lightRed,
        alignItems: "center",
        justifyContent: "center",
    },
    labelText: {
        marginTop: hp(2),
    },
    descriptionText: {
        marginVertical: hp(1),
        textAlign: "center",
    },
    buttonRow: {
        ...globalStyles.flexRowGap,
        marginTop: hp(2),
    },
    cancelButton: {
        width: wp(40),
        borderColor: colors.borderGray,
    },
    confirmButton: {
        width: wp(40),
        backgroundColor: colors.red,
    },
    cancelText: {
        color: colors.textGray,
    },
});
