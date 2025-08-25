import React, { useRef, useState } from "react";
import { View, FlatList } from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { colors, hp, wp } from "@/theme";
import { mockProjects, projectsFIlter } from "@/utilities/dummyData";
import AppWrapper from "@/core/AppWrapper";
import globalStyles from "@/styles/globalStyles";
import AppSearch from "@/components/AppSearch";
import TabHeader from "@/components/TabHeader";
import ProjectCard from "@/components/ProjectCard";
import { AppText, Pressable, RbSheetComponet } from "@/core";
import { Variant } from "@/core/AppText";
import { styles } from "./styles";
import SelectionModal from "@/components/SelectionModal";
import ProjectProgress from "@/components/ProjectProgress";
import { CalendarWhite, FilterIcon, LaoderIcon, UsersWhite } from "@/assets/svg";
import FilterSheet from "@/components/bottomSheets/FilterSheet";
import AddButton from "@/components/AddButton";
import { screenNames } from "@/navigation/screenNames";
import TaskManagmentCard from "@/components/taskManagment/TaskManagmentCard";

// ✅ Types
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

const TaskManagment: React.FC = () => {
    const navigation = useNavigation<NavigationProp<RootStackParamList>>();
    const filterSheetRef = useRef<any>(null);

    const [search, setSearch] = useState("");
    const [activeFilter, setActiveFilter] = useState<string>("Frontend");
    const [showFilterModal, setShowFilterModal] = useState(false);

    const handlePressProject = (project: Project) => {
        console.log(`Pressed Project: ${project.id} - ${project.title}`);
        navigation.navigate(screenNames.TASK_DETAIL);
        // navigation.navigate("ProjectDetailScreen", { id: project.id });
    };

    const handleSaveFilter = () => {
        console.log("Selected Filter:", activeFilter);
        setShowFilterModal(false);
    };

    return (
        <AppWrapper color={colors.grayBg} statusBarColor={colors.grayBg}>
            <View style={globalStyles.container}>
                {/* Header */}
                <TabHeader
                    backButton
                    notification={false}
                    title="Task Management"
                />

                {/* Progress cards */}
                <View style={styles.rowBetween}>
                    <ProjectProgress
                        Icon={<LaoderIcon height={wp(5)} width={wp(5)} />}
                        progress
                        item={{}}
                    />
                    <ProjectProgress
                        Icon={<UsersWhite height={wp(5)} width={wp(5)} />}
                        item={{}}
                        users
                    />
                </View>
                <View style={styles.rowBetween}>
                    <ProjectProgress item={{}} check />
                    <ProjectProgress
                        Icon={<CalendarWhite height={wp(5)} width={wp(5)} />}
                        item={{}}
                        calendar
                    />
                </View>

                {/* Search + Filters */}
                <AppSearch
                    label="Filters"
                    search={search}
                    setSearch={setSearch}
                    onPressBtn={() => filterSheetRef.current.open()}
                />

                {/* Projects List */}
                <FlatList
                    data={mockProjects?.[0]?.tasks}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <TaskManagmentCard project={item} onPress={handlePressProject} />
                    )}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ gap: hp(1), paddingBottom: hp(2) }}
                />

                {/* Floating Add Button */}
                <AddButton onPress={() => {}} />
            </View>

            {/* Bottom Sheet */}
            <RbSheetComponet ref={filterSheetRef} height={hp(38)}>
                <FilterSheet />
            </RbSheetComponet>
        </AppWrapper>
    );
};

export default TaskManagment;
