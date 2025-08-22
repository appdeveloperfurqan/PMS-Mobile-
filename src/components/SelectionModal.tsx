import { fonts } from "@/assets/fonts";
import { AppButton, AppText, Pressable } from "@/core";
import { Variant } from "@/core/AppText";
import { colors, getFontSize, hp, shadows, wp } from "@/theme";
import VectorIcons, { iconLibName } from "@/theme/vectorIcon";
import React from "react";
import { StyleSheet, Modal, View, } from "react-native";


interface Option {
    title: string;
    [key: string]: any;
}

interface SelectionModalProps {
    isVisible: boolean;
    onClose: () => void;
    onPress: (option: Option) => void;
    title: string;
    data?: Option[];
    onPressSave: (option: string) => void;
    buttonText?: string;
    selectedOption?: string | null;
}

const SelectionModal: React.FC<SelectionModalProps> = ({
    isVisible,
    onClose,
    onPress,
    title,
    data = [],
    onPressSave,
    buttonText = "Apply",
    selectedOption,
}) => {
    return (
        <Modal
            visible={isVisible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
        >
            <Pressable onPress={onClose} style={styles.overlay}>
                <Pressable opacity={1} style={styles.modalContainer}>
                    <View style={styles.headerContainer}>

                        <AppText
                            color={colors.black}
                            variant={Variant.subTitle}
                            style={styles.title}
                        >
                            {title}
                        </AppText>
                        <Pressable onPress={onClose}>
                            <VectorIcons name={iconLibName.Ionicons} iconName="close" size={wp(6)} color={colors.gray} />
                        </Pressable>
                    </View>

                    <View style={styles.contentContainer}>
                        {data.map((option) => (
                            <Pressable
                                key={option.title}
                                style={[
                                    styles.optionButton,
                                    selectedOption?.title === option?.title && {
                                        ...shadows.shadowLarge,
                                    },
                                ]}
                                onPress={() => onPress(option)}
                            >
                                <AppText variant={Variant.bodyMedium} color={colors.black} style={styles.optionText}>
                                    {option?.title}
                                </AppText>
                                <View
                                    style={[
                                        styles.radioCircle,
                                        {
                                            borderColor:
                                                selectedOption?.title === option?.title
                                                    ? colors.primary
                                                    : colors.borderGray,
                                        },
                                    ]}
                                >
                                    {selectedOption?.title === option?.title && (
                                        <View style={styles.radioSelected} />
                                    )}
                                </View>
                            </Pressable>
                        ))}
                        <View style={styles.buttonWrapper}>
                            <AppButton
                                textStyle={{ color: colors.white }}
                                text={buttonText}
                                style={styles.downloadButton}
                                onPress={onPressSave}
                            />
                        </View>
                    </View>
                </Pressable>
            </Pressable>
        </Modal>
    );
};

export default SelectionModal;

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
    },
    modalContainer: {
        width: "90%",
        backgroundColor: colors.white,
        borderRadius: hp(2),
        alignItems: "center",
        elevation: 5,
    },
    contentContainer: {
        padding: wp(4),
    },
    optionButton: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        borderWidth: 1,
        borderColor: colors.borderGray,
        paddingVertical: wp(3),
        paddingHorizontal: wp(4),
        borderRadius: hp(1.5),
        marginBottom: hp(1),
        backgroundColor: colors.white,
        width: "100%",
    },
    optionText: {
        // fontSize: getFontSize(16),
        // fontFamily: fonts.semiBold,
    },
    radioCircle: {
        height: hp(3),
        width: hp(3),
        borderRadius: hp(4),
        borderWidth: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    radioSelected: {
        height: hp(2),
        width: hp(2),
        borderRadius: hp(2),
        backgroundColor: colors.white,
        borderWidth: 6,
        borderColor: colors.primary,
    },
    buttonWrapper: {
        marginTop: hp(1),
    },
    downloadButton: {
        width: "100%",
    },
    headerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        // backgroundColor:'red',
        width: '100%',
        paddingHorizontal: wp(4),
        paddingTop: hp(1.5),
    },
    title: {
        marginTop: hp(0.5),
    },
});
