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
import { RootStackParamList, Task, FilterField } from "@/navigation/types";
const LeaveManagment: React.FC = () => {
    const navigation = useNavigation<NavigationProp<RootStackParamList>>();
    const filterSheetRef = useRef<any>(null);
    const generateAiSheet = useRef<any>(null);

    const [search, setSearch] = useState("");

    const handlePressProject = (project: Task) => {
        console.log(`Pressed Project: ${project.id} - ${project.title}`);
        navigation.navigate(screenNames.TASK_DETAIL, { id: project.id, title: project.title });
    };

    const filterData: FilterField[] = [
        {
            key: 'status',
            label: 'Status',
            data: [
                { name: 'All Status', value: undefined },
                { name: 'Done', value: 'done' },
                { name: 'In Progress', value: 'in-progress' },
                { name: 'Todo', value: 'todo' },
            ],
        },
        {
            key: 'priority',
            label: 'Priority',
            data: [
                { name: 'All Priorities', value: undefined },
                { name: 'Low', value: 'low' },
                { name: 'Medium', value: 'medium' },
                { name: 'High', value: 'high' },
            ],
        },
    ];

    return (
        <AppWrapper >
            <View style={globalStyles.container}>
                {/* Header */}
                <TabHeader backButton notification={false} title="Leave Management" />

                {/* Progress cards */}
                <View style={styles.rowBetween}>
                    <ProjectProgress
                        Icon={<LaoderIcon height={wp(5)} width={wp(5)} />}
                        progress
                    />
                    <ProjectProgress
                        Icon={<UsersWhite height={wp(5)} width={wp(5)} />}

                        users
                    />
                </View>

                <View style={styles.rowBetween}>
                    <ProjectProgress check />
                    <ProjectProgress
                        Icon={<CalendarWhite height={wp(5)} width={wp(5)} />}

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
                        <TaskManagmentCard project={item as unknown as Task} onPress={handlePressProject} />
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
                <FilterSheet data={filterData} />
            </RbSheetComponet>
            <RbSheetComponet ref={generateAiSheet} height={hp(38)}>
                <GenerateAiSheet />
            </RbSheetComponet>
        </AppWrapper>
    );
};

export default LeaveManagment;
