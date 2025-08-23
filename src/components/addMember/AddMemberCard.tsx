import React from "react";
import { View, Image, TouchableOpacity, StyleSheet } from "react-native";
import { colors, hp, wp } from "@/theme";
import { AppText } from "@/core";
import { Variant } from "@/core/AppText";
import VectorIcons, { iconLibName } from "@/theme/vectorIcon";
import images from "@/assets/images";

type Props = {
    id: number;
    name: string;
    role: string;
    skills?: string;
    isSelected: boolean;
    onPress: (id: number) => void;
};

const AddMemberCard: React.FC<Props> = ({ id, name, role, skills, isSelected, onPress }) => {
    return (
        <TouchableOpacity
            style={[
                styles.cardContainer,
                isSelected && { borderColor: colors.primary, borderWidth: 1 },
            ]}
            onPress={() => onPress(id)}
            activeOpacity={0.8}
        >
            <View style={styles.row}>
                <Image source={images.profilePlaceholder} style={styles.image} />
                <View style={styles.textContainer}>
                    <AppText color={colors.black} variant={Variant.captionMedium}>
                        {name}
                    </AppText>
                    <AppText variant={Variant.caption} color={colors.textGray}>
                        {role}
                    </AppText>
                </View>

                {/* Selection Checkbox */}
                <View style={styles.timeContainer}>
                    <View
                        style={[
                            styles.checkBox,
                            {
                                borderColor: isSelected ? colors.primary : colors.borderGray2,
                                backgroundColor: isSelected ? colors.primary : colors.transparent,
                            },
                        ]}
                    >
                        {isSelected && (
                            <VectorIcons
                                iconName="check"
                                name={iconLibName.Octicons}
                                size={hp(1.5)}
                                color={colors.white}
                            />
                        )}
                    </View>
                </View>
            </View>
            {skills && (
                <AppText variant={Variant.smallCaption} color={colors.textGray}>
                    {skills}
                </AppText>
            )}
        </TouchableOpacity>
    );
};

export default AddMemberCard;

const styles = StyleSheet.create({
    cardContainer: {
        borderWidth: 1,
        borderColor: colors.borderGray,
        borderRadius: wp(2.5),
        // marginTop: hp(2),
        width: "48%",
        marginRight: "2%",
        gap: hp(1),
        padding: wp(3),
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
    row: {
        flexDirection: "row",
        alignItems: "center",
    },
    image: {
        width: hp(4),
        height: hp(4),
        borderRadius: hp(2.5),
    },
    textContainer: {
        paddingHorizontal: wp(2),
        flex: 1,
    },
    timeContainer: {
        justifyContent: "space-between",
        height: hp(6),
    },
    checkBox: {
        borderRadius: hp(1.1),
        width: hp(2.2),
        height: hp(2.2),
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 1,
    }
})
