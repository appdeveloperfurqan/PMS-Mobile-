import React from "react";
import { TouchableOpacity, StyleSheet, ViewStyle } from "react-native";
import { colors, hp, wp, shadows, iconLibName } from "@/theme";
import { Pressable } from "@/core";
import VectorIcons from "@/theme/vectorIcon";

type AddButtonProps = {
    iconName?: string;
    iconLib?: React.ElementType;
    size?: number;
    onPress?: () => void;
    style?: ViewStyle;
};

const AddButton: React.FC<AddButtonProps> = ({
    iconName = "plus",
    iconLib = iconLibName.Octicons,
    size = wp(6),
    onPress,
    style,
}) => {
    return (
        <Pressable
            activeOpacity={0.8}
            style={[styles.container, style]}
            onPress={onPress}
        >
            <VectorIcons
                name={iconLib}
                iconName={iconName}
                size={size}
                color={colors.whiteFA}
            />
        </Pressable>
    );
};

export default AddButton;

const styles = StyleSheet.create({
    container: {
        height: hp(5.5),
        width: hp(5.5),
        borderRadius: hp(0.8),
        backgroundColor: colors.primary,
        position: "absolute",
        bottom: hp(4),
        right: wp(5),
        justifyContent: "center",
        alignItems: "center",
        ...shadows.shadowSmall,
    },
});
