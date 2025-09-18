import React, { JSX, memo, useState } from "react";
import { View, Text, StyleSheet, Image, } from "react-native";
import AppButton from "../core/AppButton";
import { DrawerContentComponentProps, } from "@react-navigation/drawer";
import { AppText, Pressable } from "@/core";
import { Variant } from "@/core/AppText";
import VectorIcons, { iconLibName } from "@/theme/vectorIcon";
import { isIOS } from "@/utilities/helperFunctions";
import images from "@/assets/images";
import { colors, hp, wp } from "@/theme";
import { AnalyticsIcon, ContractIcon, LogoutIcon, OutDoor, Reports, SettingsIcon, Tasks, TeamIcon } from "@/assets/svg";
import AppWrapper from "@/core/AppWrapper";
import { screenNames } from "./screenNames";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/store/authSlice";
import LogoutModal from "@/components/LogoutModal";

// ---------- Types ----------
interface RootState {
    auth: {
        userInfo: {
            profilePicture?: string;
            name?: string;
            reviewCountAsDriver?: number;
            ratingAsDriver?: number;
            reviewCountAsPassenger?: number;
            ratingAsPassenger?: number;
        };
        role: "driver" | "passenger" | string;
    };
}

interface CustomDrawerItemProps {
    label: string;
    onPress: () => void;
    library: keyof typeof iconLibName;
    iconName: string;
    icon: JSX.Element
}

const CustomDrawer: React.FC<DrawerContentComponentProps> = (props) => {
    const { navigation, state } = props;
    const dispatch = useDispatch()
    const [loading, setLoading] = useState(false);
    const userInfo = useSelector((state: any) => state.auth.userInfo);
    const [activeItem, setActiveItem] = useState("Home");
    const activeScreen = state?.routes[state.index]?.name;
    const [showLogoutModal, setShowLogoutModal] = useState(false);
    const handlePress = (label: string, onPress: () => void) => {
        setActiveItem(label);
        onPress();
    };
    const handleLogout = () => {
        setShowLogoutModal(false)
        setTimeout(() => {
            dispatch(logout())
        }, 500)
    }
    const CustomDrawerItem: React.FC<CustomDrawerItemProps> = memo(
        ({ label, onPress, library, iconName, icon }) => (
            <Pressable
                onPress={() => handlePress(label, onPress)}
                style={[
                    styles.drawerItem,
                    {
                        backgroundColor:
                            activeScreen === label ? "#D9D9D94D" : colors.white,
                        borderRadius: hp(1),
                    },
                ]}
            >
                {icon}
                <AppText variant={Variant.body}>{label}</AppText>
            </Pressable>
        )
    );

    return (
        <View>
            <View style={styles.drawerContainer}>
                {/* Header Section */}
                <Pressable
                    onPress={() => {
                        navigation.navigate(screenNames.Tab_NAVIGATION, {
                            screen: screenNames.PROFILE
                        });
                    }}
                    style={styles.header}
                >
                    <View style={styles.headerContent}>
                        <Image
                            source={
                                userInfo?.avatar
                                    ? { uri: userInfo?.avatar }
                                    : images.profilePlaceholder
                            }
                            style={styles.userImage}
                        />
                        <View style={styles.userInfo}>
                            <Text style={styles.name}>{userInfo?.name ?? "Furqan Hameed"}</Text>
                        </View>
                    </View>
                    <VectorIcons
                        name={iconLibName.Ionicons}
                        iconName="chevron-forward"
                        size={20}
                        color={colors.gray}
                    />
                </Pressable>

                {/* Menu Section */}
                <View style={styles.menu}>
                    {(userInfo?.role === "admin" || userInfo?.role === "hr") && <CustomDrawerItem
                        label="Team"
                        icon={<TeamIcon />}
                        onPress={() => navigation.navigate(screenNames.TEAM)}
                    />}

                    <CustomDrawerItem
                        library={iconLibName.AntDesign}
                        iconName="wallet"
                        label="Analytics"
                        icon={<AnalyticsIcon />}
                        onPress={() => navigation.navigate(screenNames.ANALYTICS)}
                    />
                    <CustomDrawerItem
                        library={iconLibName.AntDesign}
                        iconName="wallet"
                        label="Leaves"
                        icon={<OutDoor />}
                        onPress={() => navigation.navigate(screenNames.LEAVE_MANAGMENT)}
                    />
                    <CustomDrawerItem
                        library={iconLibName.MaterialCommunityIcons}
                        iconName="shield-check-outline"
                        label="Reports"
                        icon={<Reports />}
                        onPress={() => navigation.navigate(screenNames.REPORTS)}
                    />
                    <CustomDrawerItem
                        library={iconLibName.MaterialCommunityIcons}
                        iconName="star-circle-outline"
                        label="Tasks"
                        icon={<Tasks />}
                        onPress={() => navigation.navigate(screenNames.TASK_MANAGEMENT)}
                    />
                    <CustomDrawerItem
                        library={iconLibName.FontAwesome}
                        iconName="user-o"
                        label="Contracts"
                        icon={<ContractIcon />}
                        onPress={() => { }}
                    />
                    <CustomDrawerItem
                        library={iconLibName.Feather}
                        iconName="settings"
                        label="Settings"
                        icon={<SettingsIcon />}
                        onPress={() => navigation.navigate(screenNames.SETTINGS)}
                    />
                </View>

                {/* Footer Section */}
                <View
                    style={{
                        paddingHorizontal: wp(4),
                        paddingTop: hp(2),
                        width: "100%",
                        alignItems: "center",
                        borderTopWidth: 0.8,
                        borderTopColor: colors.borderGray2,
                        paddingBottom: hp(3),
                    }}
                >
                    <AppButton
                        isLoading={loading}
                        text={'Logout'}
                        onPress={() => setShowLogoutModal(true)}
                        secondary
                        textStyle={{
                            color: colors.red,
                        }}
                        style={{

                            borderColor: colors.red,

                        }}
                    />

                </View>
            </View>
            <LogoutModal
                label="Logout"
                description="Are you sure you want to log out from your account? You can log back in anytime."
                isVisible={showLogoutModal}
                onClose={() => setShowLogoutModal(false)}
                buttonText="Logout"
                Icon={<LogoutIcon height={wp(6)} width={wp(6)} />}
                onPress={() => handleLogout()}

            />
        </View>
    );
};


const styles = StyleSheet.create({
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: 20,
        borderBottomWidth: 0.8,
        borderBottomColor: colors.borderGray2,
        paddingHorizontal: wp(4),
        paddingTop: hp(6),
    },
    headerContent: {
        flexDirection: "row",
        alignItems: "center",
    },
    userImage: {
        width: 50,
        height: 50,
        borderRadius: 50,
        marginRight: 10,
    },
    userInfo: {
        marginRight: 10,
    },
    name: {
        color: "#111",
        fontSize: 16,
        fontWeight: "bold",
    },
    rating: {
        color: "#111",
        fontSize: 14,
        marginTop: hp(0.6),
    },
    menu: {
        flex: 1,
        marginVertical: 15,
        paddingHorizontal: wp(4),
    },
    drawerItem: {
        paddingVertical: 10,
        flexDirection: "row",
        paddingHorizontal: wp(2),
        gap: wp(2.5),
        marginVertical: hp(0.5),
        alignItems: "center",
    },
    drawerItemLabel: {
        color: colors.textGray,
        fontSize: 16,
    },
    drawerContainer: {
        height: "100%",
        backgroundColor: colors.white,
        paddingVertical: isIOS ? hp(1) : hp(2),
    },
});

export default CustomDrawer;
