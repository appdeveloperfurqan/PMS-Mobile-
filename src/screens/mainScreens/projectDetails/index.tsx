import React, { useCallback, useState } from "react";
import { View } from "react-native";
import { useFocusEffect, useNavigation, useRoute } from "@react-navigation/native";
import { colors, hp, wp } from "@/theme";
import AppWrapper from "@/core/AppWrapper";
import globalStyles from "@/styles/globalStyles";
import TabHeader from "@/components/TabHeader";
import TabsView, { TabItem } from "@/components/TabsView";
import OverViewTab from "@/components/projectDetails/OverViewTab";
import TeamTab from "@/components/projectDetails/TeamTab";
import TasksTab from "@/components/projectDetails/TasksTab";
import ReportsTab from "@/components/projectDetails/ReportsTab";
import DocumentTab from "@/components/projectDetails/DocumentTab";
import ChatTab from "@/components/projectDetails/ChatTab";
import AiSummaryTab from "@/components/projectDetails/AiSummaryTab";
import { useGetProjectByIdQuery } from "@/services/apis/projectsSlice";
import CustomeLoader from "@/core/CustomeLoader";
import { screenNames } from "@/navigation/screenNames";
import { useDispatch } from "react-redux";
import { clearUsers } from "@/store/selectUsers";

const FILTERS = ["Frontend", "Backend", "Planning", "Design"];

const ProjectDetails = () => {
    const navigation = useNavigation<any>();
    const { project } = useRoute<any>().params;
    const dispatch = useDispatch();
    // console.log("project:::::::::@#34", project?._id);
    const { data, isLoading, error } = useGetProjectByIdQuery(project?._id, {
        refetchOnMountOrArgChange: true,
    });
    useFocusEffect(
        useCallback(() => {
            console.log('Projects useFocusEffect')
            dispatch(clearUsers())
        }, [])
    )
    const tabs: TabItem[] = [
        {
            key: "OverView",
            title: "OverView",
            component: () =>
                isLoading ?
                    <CustomeLoader /> :
                    <OverViewTab project={data?.data} />,
        },
        {
            key: "Team",
            dots: true,
            title: "Team",
            component: () =>
                isLoading ?
                    <CustomeLoader /> :
                    <TeamTab project={data?.data} />,
        },
        {
            key: "Tasks",
            dots: true,
            title: "Tasks",
            component: () => <TasksTab />,
        },
        {
            key: "Reports",
            dots: true,
            title: "Reports",
            component: () => <ReportsTab />,
        },
        {
            key: "Document",
            dots: true,
            title: "Documents",
            component: () => <DocumentTab data={data?.data?.documents} />,
        },
        {
            key: "Chat",
            dots: true,
            title: "Chats",
            component: () => <ChatTab project={data?.data} />,
        },
        {
            key: "AiSummary",
            dots: true,
            title: "AI Summary",
            component: () => <AiSummaryTab />,
        },
        {
            key: "projectHistory",
            dots: true,
            title: "Project History",
            component: () => <AiSummaryTab />,
        },
        {
            key: "projectAudit",
            dots: true,
            title: "Project Audit",
            component: () => <AiSummaryTab />,
        },

    ]

    return (
        <AppWrapper color={colors.grayBg} statusBarColor={colors.grayBg}>
            <View style={globalStyles.container}>
                <TabHeader
                    backButton
                    editIcon
                    title="Project Details"
                    onNotificationPress={() => console.log("Notification Pressed")}
                    onEditPress={() => navigation.navigate(screenNames.EDIT_PROJECT, { item: data?.data })}

                />
                <TabsView width={92} tabs={tabs} scrollEnabled tabIndex={0} />
            </View>

        </AppWrapper>
    );
};

export default ProjectDetails;


