import React from "react";
import { View, StyleSheet, ViewStyle } from "react-native";
import { AppText } from "@/core";
import { colors, hp, wp } from "@/theme";
import { Variant } from "@/core/AppText";

interface TagCardProps {
    label: string;
    borderColor?: string;
    bgColor?: string;
    style?: ViewStyle;
    textColor?: string
}

const TagCard: React.FC<TagCardProps> = ({ label, borderColor, bgColor, style, textColor }) => {
    return (
        <View
            style={[
                styles.tag,
                { borderColor: borderColor ?? colors.transparent, backgroundColor: bgColor ?? colors.transparent },
                style,
            ]}
        >
            <AppText color={textColor ?? colors.black} variant={Variant.captionMedium}>
                {label}
            </AppText>
        </View>
    );
};

export default TagCard;

const styles = StyleSheet.create({
    tag: {
        paddingHorizontal: wp(2.5),
        paddingVertical: hp(0.4),
        borderRadius: wp(2),
        marginRight: wp(1.5),
        marginBottom: hp(0.8),
        borderWidth: 1,
    },

});
