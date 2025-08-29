import React from "react";
import { View, StyleSheet, Image } from "react-native";
import { AppText, Pressable } from "@/core";
import globalStyles from "@/styles/globalStyles";
import VectorIcons, { iconLibName } from "@/theme/vectorIcon";
import { Variant } from "@/core/AppText";
import { colors, wp, hp } from "@/theme";
import { BarIcon, BellIcon, EditIconBlack } from "@/assets/svg";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import images from "@/assets/images";

interface Props {
    title?: string;
    onNotificationPress?: () => void;
    home?: boolean;
    backButton?: boolean;
    editIcon?: boolean
    notification?: boolean;
    image?: string
}

const TabHeader = ({ title = "Projects",
    onNotificationPress,
    home = false,
    backButton = false,
    editIcon = false,
    notification = true,
    image
}: Props) => {
    const navigation = useNavigation();
    return (
        <View
            style={[
                globalStyles.rowJustify,
                { marginBottom: hp(2), alignItems: "center" },
            ]}
        >
            {/* Back + Title */}
            <View style={globalStyles.flexRowGap}>
                {home &&
                    <View >
                        <Image source={image ? { uri: image } : images.profilePlaceholder} style={{ height: 40, width: 40, borderRadius: 20 }} />
                    </View>
                }
                {
                    backButton &&
                    <Pressable onPress={() => navigation.goBack()}>
                        <VectorIcons name={iconLibName.Ionicons} iconName="chevron-back" size={wp(6)} color={colors.gray} />
                    </Pressable>
                }
                <AppText color={colors.black} variant={Variant.regularFontSemiBold}>
                    {title}
                </AppText>
            </View>

            <View style={[globalStyles.flexRowGap, { gap: wp(4) }]}>
                {/* Notifications */}
                {editIcon && <Pressable onPress={onNotificationPress}>

                </Pressable>}
                {notification && <Pressable onPress={onNotificationPress}>
                    <BellIcon height={wp(6)} width={wp(6)} />
                    <View style={styles.notificationDot} />
                </Pressable>
                }
                {home &&
                    <Pressable onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
                        <BarIcon height={wp(6)} width={wp(6)} />

                    </Pressable>
                }

            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    notificationDot: {
        backgroundColor: colors.red,
        height: hp(1.1),
        width: hp(1.1),
        borderRadius: hp(1),
        position: "absolute",
        top: 0,
        right: 2,
    },
});

export default TabHeader;
