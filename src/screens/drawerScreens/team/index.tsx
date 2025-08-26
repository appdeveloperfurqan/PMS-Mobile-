import React, { useRef, useState } from "react";
import { View, FlatList } from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { colors, getFontSize, hp, wp } from "@/theme";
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
    CalendarBlack,
    CalendarWhite,
    DelBlack,
    EditBlack,
    EditIcon,
    LaoderIcon,
    UsersWhite,
} from "@/assets/svg";
import FilterSheet from "@/components/bottomSheets/FilterSheet";
import AddButton from "@/components/AddButton";
import { screenNames } from "@/navigation/screenNames";
import TaskManagmentCard from "@/components/taskManagment/TaskManagmentCard";
import GenerateAiSheet from "@/components/bottomSheets/GenerateAiSheet";
import TeamManagmentCard from "@/components/team/TeamManagmentCard";
import InfoRow from "@/components/InfoRow";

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
const actionSheetData = [
    {
        id: 1,
        title: "Edit",
        icon: <EditBlack height={wp(6)} width={wp(6)} />,
    },
    {
        id: 2,
        title: "Delete",
        icon: <DelBlack height={wp(6)} width={wp(6)} />,
    },
];

const Team: React.FC = () => {
    const navigation = useNavigation<NavigationProp<RootStackParamList>>();
    const filterSheetRef = useRef<any>(null);
    const actionSheetRef = useRef<any>(null);

    const [search, setSearch] = useState("");

    const handlePressProject = (project: Project) => {
        console.log(`Pressed Project: ${project.id} - ${project.title}`);
        navigation.navigate(screenNames.TASK_DETAIL);
    };

    return (
        <AppWrapper color={colors.grayBg} statusBarColor={colors.grayBg}>
            <View style={globalStyles.container}>
                {/* Header */}
                <TabHeader backButton title="Team Management" />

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
                        Team Managment
                    </AppText>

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
                        <TeamManagmentCard project={item} onPress={handlePressProject} onPressBar={() => actionSheetRef.current.open()} />
                    )}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.listContainer}
                />

                {/* Floating Add Button */}
                <AddButton
                    onPress={() => navigation.navigate(screenNames.ADD_TEAM_MEMBER)}
                />
            </View>

            {/* Bottom Sheets */}
            <RbSheetComponet ref={filterSheetRef} height={hp(52)}>
                <FilterSheet />
            </RbSheetComponet>
            <RbSheetComponet ref={actionSheetRef} height={hp(38)}>
                <View style={{ padding: hp(2), gap: hp(2) }}>
                    {actionSheetData.map((item) => (
                        <Pressable style={globalStyles.flexRowGap}>
                            {item.icon}
                            <AppText color={colors.black} variant={Variant.body}>
                                {item.title}
                            </AppText>
                        </Pressable>
                    ))}

                </View>
            </RbSheetComponet>
        </AppWrapper>
    );
};

export default Team;
