import React, { useState } from "react";
import { View, Image } from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { colors, wp } from "@/theme";
import AppWrapper from "@/core/AppWrapper";
import globalStyles from "@/styles/globalStyles";
import TabHeader from "@/components/TabHeader";
import { AppText, Pressable, Scrollable } from "@/core";
import { Variant } from "@/core/AppText";
import images from "@/assets/images";
import VectorIcons, { iconLibName } from "@/theme/vectorIcon";
import {
  BellGray,
  DelIcon,
  FileICon,
  HelpIcon,
  LogoutIcon,
  UserGray,
} from "@/assets/svg";
import { styles } from "./styles"; // 👈 external stylesheet import
import { screenNames } from "@/navigation/screenNames";
import LogoutModal from "@/components/LogoutModal";
import { logout } from "@/store/authSlice";
import { useDispatch } from "react-redux";

type RootStackParamList = {
  Projects: undefined;
  ProjectDetailScreen: { id: string };
  ADD_PROJECT: undefined;
};

type Project = {
  id: string;
  title: string;
  [key: string]: any;
};

const SettingItem = ({
  icon,
  label,
  color = colors.textGray,
  onPress,
}: {
  icon: React.ReactNode;
  label: string;
  color?: string;
  onPress?: () => void;
}) => (
  <Pressable onPress={onPress} style={styles.settingItem}>
    <View style={globalStyles.flexRowGap}>
      {icon}
      <AppText color={color} variant={Variant.bodyMedium}>
        {label}
      </AppText>
    </View>
    <VectorIcons
      name={iconLibName.Ionicons}
      iconName="chevron-forward-outline"
      size={wp(4.5)}
      color={colors.textGray}
    />
  </Pressable>
);

const Settings: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const dispatch = useDispatch()
  const [search, setSearch] = useState("");
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const handleLogout = () => {
    setShowLogoutModal(false)
    setTimeout(() => {
      dispatch(logout())
    }, 300)
  }
  return (
    <AppWrapper color={colors.grayBg} statusBarColor={colors.grayBg}>
      <Scrollable contentContainerStyle={globalStyles.container}>
        <TabHeader backButton notification={false} title="Settings" />

        <View style={styles.profileSection}>
          <Image source={images.profilePlaceholder} style={styles.profileImage} />
          <AppText color={colors.black} variant={Variant.regularFontMedium}>
            Furqan Hameed
          </AppText>
        </View>

        <AppText style={styles.sectionTitle} color={colors.black} variant={Variant.regularFontMedium}>
          Account
        </AppText>
        <SettingItem
          onPress={() => navigation.navigate(screenNames.EDIT_PROFILE)}
          icon={<UserGray height={wp(5)} width={wp(5)} />} label="Edit Profile" />
        <SettingItem
          onPress={() => navigation.navigate(screenNames.CHNAGE_PASSWORD)}
          icon={<UserGray height={wp(5)} width={wp(5)} />} label="Change Password" />

        <AppText style={styles.sectionTitle} color={colors.black} variant={Variant.regularFontMedium}>
          Preferences
        </AppText>
        <SettingItem
          onPress={() => navigation.navigate(screenNames.NOTIFICATION_SETTINGS)}
          icon={<BellGray height={wp(5)} width={wp(5)} />} label="Notifications" />

        <AppText style={styles.sectionTitle} color={colors.black} variant={Variant.regularFontMedium}>
          Legal
        </AppText>
        <SettingItem
          onPress={() => navigation.navigate(screenNames.TERMS_SCREEN)}
          icon={<FileICon height={wp(5)} width={wp(5)} />} label="Terms & Conditions" />
        <SettingItem
          onPress={() => navigation.navigate(screenNames.PRIVACY_POLICY)}
          icon={<FileICon height={wp(5)} width={wp(5)} />} label="Privacy Policy" />

        <AppText style={styles.sectionTitle} color={colors.black} variant={Variant.regularFontMedium}>
          Support
        </AppText>
        <SettingItem
          onPress={() => navigation.navigate(screenNames.HELP_SUPPORT)}
          icon={<HelpIcon height={wp(5)} width={wp(5)} />} label="Help & Support" />

        <AppText style={styles.sectionTitle} color={colors.black} variant={Variant.regularFontMedium}>
          Danger Zone
        </AppText>
        <SettingItem
          onPress={() => setShowDeleteModal(true)}
          icon={<DelIcon height={wp(5)} width={wp(5)} />}
          label="Delete Account"
          color={colors.red}
        />
        <SettingItem
          onPress={() => setShowLogoutModal(true)}
          icon={<LogoutIcon height={wp(5)} width={wp(5)} />} label="Logout" />
      </Scrollable>
      <LogoutModal
        label="Logout"
        description="Are you sure you want to log out from your account? You can log back in anytime."
        isVisible={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        buttonText="Logout"
        Icon={<LogoutIcon height={wp(6)} width={wp(6)} />}
        onPress={() => handleLogout()}

      />
      {/* <LogoutModal
        isVisible={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        Icon={<DelIcon height={wp(6)} width={wp(6)} />}
        label="Delete Account"
        description="This action is permanent. All your data, settings, and history will be permanently deleted and cannot be recovered. Do you still want to continue?"
        buttonText="Delete"
      /> */}
    </AppWrapper>
  );
};

export default Settings;
