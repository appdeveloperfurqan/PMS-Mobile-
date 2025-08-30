import React, { useState } from "react";
import { View, FlatList, StyleSheet } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { colors, hp, wp } from "@/theme";
import { mockProjects, projectsFIlter } from "@/utilities/dummyData";
import AppWrapper from "@/core/AppWrapper";
import globalStyles from "@/styles/globalStyles";
import AppSearch from "@/components/AppSearch";
import TabHeader from "@/components/TabHeader";
import ProjectCard from "@/components/ProjectCard";
import { AppText, Pressable, Scrollable } from "@/core";
import { Variant } from "@/core/AppText";
import { styles } from "./styles";
import SelectionModal from "@/components/SelectionModal";
import TabsView, { TabItem } from "@/components/TabsView";
import OverViewTab from "@/components/projectDetails/OverViewTab";
import TeamTab from "@/components/projectDetails/TeamTab";
import TasksTab from "@/components/projectDetails/TasksTab";
import ReportsTab from "@/components/projectDetails/ReportsTab";
import DocumentTab from "@/components/projectDetails/DocumentTab";
import ChatTab from "@/components/projectDetails/ChatTab";
import AiSummaryTab from "@/components/projectDetails/AiSummaryTab";
import { useGetProjectByIdQuery } from "@/services/apis/projectsSlice";
import { SvgLoader } from "@/assets/svg";
import { ActivityIndicator } from "react-native";
import CustomeLoader from "@/core/CustomeLoader";

const FILTERS = ["Frontend", "Backend", "Planning", "Design"];

const ProjectDetails = () => {
    const navigation = useNavigation<any>();
    const { project } = useRoute<any>().params;
    // console.log("project:::::::::@#34", project?._id);
    const { data, isLoading, error } = useGetProjectByIdQuery(project?._id, {
        refetchOnMountOrArgChange: true,
    });
    // console.log("data:::::::::::::33", data?.data);
    const [search, setSearch] = useState("");
    const [activeFilter, setActiveFilter] = useState("Frontend");
    const [showFilterModal, setShowFilterModal] = useState(false);
    const [selectionType, setSelectionType] = useState({});
    const handlePressProject = (project: any) => {
        console.log(`Pressed Project: ${project.id} - ${project.title}`);
        // navigation.navigate("ProjectDetailScreen", { item: project });
    };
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
            component: () => <DocumentTab />,
        },
        {
            key: "Chat",
            dots: true,
            title: "Chats",
            component: () => <ChatTab project={data?.data}/>,
        },
        {
            key: "AiSummary",
            dots: true,
            title: "AI Summary",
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
                />
                <TabsView width={92} tabs={tabs} scrollEnabled />
            </View>

        </AppWrapper>
    );
};

export default ProjectDetails;


