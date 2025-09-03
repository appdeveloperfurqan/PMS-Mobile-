import React, { useRef, useState } from "react";
import { View, FlatList } from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { colors, hp, wp } from "@/theme";
import { mockProjects } from "@/utilities/dummyData";
import AppWrapper from "@/core/AppWrapper";
import globalStyles from "@/styles/globalStyles";
import AppSearch from "@/components/AppSearch";
import TabHeader from "@/components/TabHeader";
import { AppText, Pressable, RbSheetComponet } from "@/core";
import { Variant } from "@/core/AppText";
import ProjectProgress from "@/components/ProjectProgress";
import { styles } from "./styles";
import {
    AiIcon,
    CalendarWhite,
    LaoderIcon,
    UsersWhite,
} from "@/assets/svg";
import FilterSheet from "@/components/bottomSheets/FilterSheet";
import AddButton from "@/components/AddButton";
import { screenNames } from "@/navigation/screenNames";
import TaskManagmentCard from "@/components/taskManagment/TaskManagmentCard";
import GenerateAiSheet from "@/components/bottomSheets/GenerateAiSheet";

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
    const generateAiSheet = useRef<any>(null);

    const [search, setSearch] = useState("");

    const handlePressProject = (project: Project) => {
        console.log(`Pressed Project: ${project.id} - ${project.title}`);
        navigation.navigate(screenNames.TASK_DETAIL);
    };

    return (
        <AppWrapper color={colors.grayBg} statusBarColor={colors.grayBg}>
            <View style={globalStyles.container}>
                {/* Header */}
                <TabHeader backButton notification={false} title="Task Management" />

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

                {/* All Tasks + AI Generate */}
                <View style={styles.rowBetween}>
                    <AppText variant={Variant.bodyMedium} style={globalStyles.label}>
                        All Tasks
                    </AppText>
                    <Pressable
                        onPress={() => generateAiSheet.current.open()}
                        style={styles.aiGenerateButton}
                    >
                        <AiIcon height={wp(4)} width={wp(4)} />
                        <AppText color={colors.primary} variant={Variant.smallCaption}>
                            AI Generate
                        </AppText>
                    </Pressable>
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
                    contentContainerStyle={styles.listContainer}
                />

                {/* Floating Add Button */}
                <AddButton
                    onPress={() => navigation.navigate(screenNames.ADD_TASK)}
                />
            </View>

            {/* Bottom Sheets */}
            <RbSheetComponet ref={filterSheetRef} height={hp(52)}>
                <FilterSheet />
            </RbSheetComponet>
            <RbSheetComponet ref={generateAiSheet} height={hp(38)}>
                <GenerateAiSheet />
            </RbSheetComponet>
            
        </AppWrapper>
    );
};

export default TaskManagment;
