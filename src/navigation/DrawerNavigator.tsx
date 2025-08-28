import React, { useEffect, useRef } from "react";
import {
    createDrawerNavigator,
    DrawerContentComponentProps,
} from "@react-navigation/drawer";
import * as ui from "../screens";
import { createStackNavigator } from "@react-navigation/stack";
import { CommonActions } from "@react-navigation/native";
import { screenNames } from "./screenNames";
import CustomDrawer from "./CustomDrawer";
import { navigationRef } from "./navigationRef";
import TabNavigator from "./TabNavigator";

// ---------- Types ----------
interface RootState {
    auth: {
        role: "driver" | "passenger" | string; // adjust to your roles
    };
}

type DrawerParamList = {
    [screenNames.ANALYTICS]: undefined;
    [screenNames.REPORTS]: undefined;
    [screenNames.SETTINGS]: undefined;
    [screenNames.TEAM]: undefined;
    [screenNames.CONTRACTS]: undefined;
    [screenNames.PROFILE]: undefined;
    [screenNames.TASK_MANAGEMENT]: undefined;
    [screenNames.TASK_DETAIL]: undefined;
};

const Drawer = createDrawerNavigator<DrawerParamList>();
const Stack = createStackNavigator(); // if you later use Stack

// ---------- Component ----------
const DrawerNavigator: React.FC = () => {
    const role = '';
    const prevRole = useRef(role);



    return (
        <Drawer.Navigator
            backBehavior='history'

            screenOptions={{
                drawerStatusBarAnimation: 'fade',
                headerShown: false,
                drawerStyle: { width: "70%" },
                drawerType: "front",
                drawerPosition: "right",
            }}
            drawerContent={(props: DrawerContentComponentProps) => (
                <CustomDrawer {...props} />
            )}
        >
            <Stack.Screen name={screenNames.Tab_NAVIGATION} component={TabNavigator} />
            <Drawer.Screen name={screenNames.ANALYTICS} component={ui.Analytics} />
            <Drawer.Screen name={screenNames.REPORTS} component={ui.Reports} />
            <Drawer.Screen name={screenNames.SETTINGS} component={ui.Settings} />
            <Drawer.Screen name={screenNames.CONTRACTS} component={ui.Contracts} />
            <Drawer.Screen name={screenNames.TASK_DETAIL} component={ui.TaskDetail} />
            <Drawer.Screen name={screenNames.TEAM} component={ui.Team} />
            <Stack.Screen name={screenNames.TASK_MANAGEMENT} component={ui.TaskManagment} />
            <Stack.Screen name={screenNames.LEAVE_MANAGMENT} component={ui.LeaveManagment} />

        </Drawer.Navigator>
    );
};

export default DrawerNavigator;
