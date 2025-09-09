import React from "react";
import { View, Image, TouchableOpacity, StyleSheet } from "react-native";
import { colors, hp, wp } from "@/theme";
import { AppText, Scrollable } from "@/core";
import { Variant } from "@/core/AppText";
import VectorIcons, { iconLibName } from "@/theme/vectorIcon";
import images from "@/assets/images";
import globalStyles from "@/styles/globalStyles";

type Props = {
    item: any;

    isSelected: boolean;
    onPress: (id: number) => void;
};

const AddMemberCard: React.FC<Props> = ({ item, isSelected, onPress }) => {
    return (
        <TouchableOpacity
            style={[
                styles.cardContainer,
                isSelected && { borderColor: colors.primary, borderWidth: 1 },
            ]}
            onPress={() => onPress(item)}
            activeOpacity={0.8}
        >
            <View style={styles.row}>
                <Image source={item?.avatar ? { uri: item?.avatar } : images.profilePlaceholder} style={styles.image} />
                <View style={styles.textContainer}>
                    <AppText color={colors.black} variant={Variant.captionMedium}>
                        {item?.name}
                    </AppText>
                    <AppText variant={Variant.smallCaption} color={colors.textGray}>
                        {item?.role}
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
            {item?.techStack && (
                <Scrollable horizontal containerStyle={globalStyles.flexRowGap}>
                    {item?.techStack?.map((stack: any) =>
                        <AppText variant={Variant.smallCaption} color={colors.textGray}>
                            {stack}
                        </AppText>
                    )}
                </Scrollable>
            )
            }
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
