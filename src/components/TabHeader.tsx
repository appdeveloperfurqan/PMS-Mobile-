import React from "react";
import { View, StyleSheet, Image } from "react-native";
import { AppText, Pressable } from "@/core";
import globalStyles from "@/styles/globalStyles";
import VectorIcons, { iconLibName } from "@/theme/vectorIcon";
import { Variant } from "@/core/AppText";
import { colors, wp, hp } from "@/theme";
import { BarIcon, BellIcon, DelIcon, EditIconBlack } from "@/assets/svg";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import images from "@/assets/images";
import { screenNames } from "@/navigation/screenNames";

interface Props {
  title?: string;
  onNotificationPress?: () => void;
  onBackPress?: () => void;
  onEditPress?: () => void;
  onDeletePress?: () => void;
  onProfilePress?: () => void;
  home?: boolean;
  backButton?: boolean;
  editIcon?: boolean;
  notification?: boolean;
  delIcon?: boolean;
  image?: string;
  leftIcon?: React.ReactNode;
}

const TabHeader: React.FC<Props> = ({
  title = "Projects",
  onNotificationPress,
  onBackPress,
  onEditPress,
  onDeletePress,
  onProfilePress,
  home = false,
  backButton = false,
  editIcon = false,
  notification = true,
  delIcon = false,
  image,
  leftIcon
}) => {
  const navigation = useNavigation();

  const handleBackPress = () => (onBackPress ? onBackPress() : navigation.goBack());
  const handleDrawerOpen = () => navigation.dispatch(DrawerActions.openDrawer());

  return (
    <View style={[globalStyles.rowJustify, styles.container]}>
      {/* Left Section */}
      <View style={globalStyles.flexRowGap}>
        {home && (
          <Pressable>
            <Image
              source={images.AppLogo}
              style={styles.profileImage}
            />
          </Pressable>
        )}

        {backButton && (
          <Pressable onPress={handleBackPress}>
            <VectorIcons
              name={iconLibName.Ionicons}
              iconName="chevron-back"
              size={wp(6)}
              color={colors.gray}
            />
          </Pressable>
        )}
        <Pressable disabled={!home} onPress={() => navigation.navigate(screenNames.PROFILE)}>
          <AppText style={{marginTop: home ? hp(0.5) : 0}} color={home ? colors.primary : colors.black} variant={home ? Variant.title : Variant.regularFontSemiBold}>
            {title}
          </AppText>
        </Pressable>
      </View>

      {/* Right Section */}
      <View style={[globalStyles.flexRowGap, styles.rightIcons]}>
        {editIcon && (
          <Pressable style={[styles.iconButton, styles.editButton]} onPress={onEditPress}>
            <EditIconBlack height={wp(6.8)} width={wp(6.8)} />
          </Pressable>
        )}

        {delIcon && (
          <Pressable style={[styles.iconButton, styles.deleteButton]} onPress={onDeletePress}>
            <DelIcon height={wp(5)} width={wp(5)} />
          </Pressable>
        )}

        {notification && (
          <Pressable onPress={onNotificationPress} style={styles.notificationWrapper}>
            <BellIcon height={wp(6)} width={wp(6)} />
            <View style={styles.notificationDot} />
          </Pressable>
        )}
        {leftIcon}

        {home && (
          <Pressable onPress={handleDrawerOpen}>
            <BarIcon height={wp(6)} width={wp(6)} />
          </Pressable>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: hp(2),
    alignItems: "center",
  },
  profileImage: {
    height: wp(11),
    width: wp(11),
    borderRadius: wp(10),
  },
  rightIcons: {
    gap: wp(2),
  },
  iconButton: {
    padding: wp(1),
    borderRadius: wp(1),
    alignItems: "center",
    justifyContent: "center",
  },
  editButton: {
    backgroundColor: colors.whiteF2,
  },
  deleteButton: {
    backgroundColor: colors.lightRed,
  },
  notificationWrapper: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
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
