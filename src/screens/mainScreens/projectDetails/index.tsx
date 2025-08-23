import React, { useState } from "react";
import { View, FlatList, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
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

const FILTERS = ["Frontend", "Backend", "Planning", "Design"];

const ProjectDetails = () => {
    const navigation = useNavigation<any>();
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
            component: () => <OverViewTab />,
        },
        {
            key: "Team",
            dots: true,
            title: "Team",
            component: () => <TeamTab />,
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
            component: () => <ChatTab />,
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


