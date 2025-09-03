import React, { useRef, useState } from "react";
import { View, FlatList } from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { colors, hp, wp } from "@/theme";
import { departmentsData, rolesData } from "@/utilities/dummyData";
import AppWrapper from "@/core/AppWrapper";
import globalStyles from "@/styles/globalStyles";
import AppSearch from "@/components/AppSearch";
import TabHeader from "@/components/TabHeader";
import { AppText, Pressable, RbSheetComponet } from "@/core";
import { Variant } from "@/core/AppText";
import ProjectProgress from "@/components/ProjectProgress";
import { styles } from "./styles";
import {
    CallIcon,
    ClockWhite,
    DelBlack,
    DelIcon,
    EditBlack,
    EyeIcon,
    GoalIcon,
    TeamWhite,
    UsersWhite,
} from "@/assets/svg";
import FilterSheet from "@/components/bottomSheets/FilterSheet";
import AddButton from "@/components/AddButton";
import { screenNames } from "@/navigation/screenNames";
import TeamManagmentCard from "@/components/team/TeamManagmentCard";
import {
    useDeleteUserMutation,
    useGetAllUsersQuery,
    useGetUsersStatsQuery,
} from "@/services/apis/userSlice";
import LogoutModal from "@/components/LogoutModal";
import CustomeLoader from "@/core/CustomeLoader";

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

const ACTIONS = [
    { id: 1, title: "Contact", icon: <CallIcon height={wp(6)} width={wp(6)} /> },
    { id: 2, title: "View", icon: <EyeIcon height={wp(6)} width={wp(6)} /> },
    { id: 3, title: "Edit", icon: <EditBlack height={wp(6)} width={wp(6)} /> },
    { id: 4, title: "Delete", icon: <DelBlack height={wp(6)} width={wp(6)} /> },
];

const FILTER_FIELDS = [
    { key: "role", label: "Role", data: rolesData },
    { key: "department", label: "Department", data: departmentsData },
];

const Team: React.FC = () => {
    const navigation = useNavigation<NavigationProp<RootStackParamList>>();
    const filterSheetRef = useRef<any>(null);
    const actionSheetRef = useRef<any>(null);

    const [filters, setFilters] = useState({ role: "", department: "" });
    const [search, setSearch] = useState("");
    const [selectedItem, setSelectedItem] = useState<any>(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    const { data, isLoading } = useGetAllUsersQuery(
        { page: 1, limit: 10, ...filters },
        { refetchOnMountOrArgChange: true }
    );

    const { data: usersStats, isLoading: usersStatsLoading } = useGetUsersStatsQuery();
    console.log("usersStats", usersStats);
    const [deleteUser, { isLoading: isDeleting }] = useDeleteUserMutation();

    const handleApplyFilters = (newFilters: any) => {
        setFilters({
            role: newFilters.role?.value || "",
            department: newFilters.department?.value || "",
        });
        filterSheetRef.current?.close();
    };

    const handleActionPress = (action: string) => {
        actionSheetRef.current?.close();

        switch (action) {
            case "Contact":
                console.log("Contact pressed");
                break;
            case "View":
                navigation.navigate(screenNames.PROJECT_DETAIL_SCREEN, { id: selectedItem?.id });
                break;
            case "Edit":
                console.log("Edit pressed");
                break;
            case "Delete":
                setTimeout(() => setShowDeleteModal(true), 300);
                break;
        }
    };

    const handleDeleteUser = async () => {
        try {
            const response = await deleteUser({ userId: selectedItem?.id }).unwrap();
            if (response?.success) setShowDeleteModal(false);
        } catch (error) {
            console.error("Failed to delete user:", error);
        }
    };

    return (
        <AppWrapper color={colors.grayBg} statusBarColor={colors.grayBg}>
            <View style={globalStyles.container}>
                <TabHeader backButton title="Team Management" />

                <View style={styles.rowBetween}>
                    <ProjectProgress
                        Icon={<TeamWhite height={wp(5)} width={wp(5)} />}
                        progress={usersStatsLoading ? 0 : usersStats?.data?.totalUsers}
                        label="Total Employees"
                    />
                    <ProjectProgress
                        Icon={<UsersWhite height={wp(5)} width={wp(5)} />}
                        progress={usersStatsLoading ? 0 : usersStats?.data?.activeUsers}
                        label="Active Members"
                    />
                </View>

                <View style={styles.rowBetween}>
                    <ProjectProgress
                        Icon={<ClockWhite height={wp(5)} width={wp(5)} />}
                        progress={usersStatsLoading ? 0 : usersStats?.activeProjects}
                        label="Avg Utilization"
                    />
                    <ProjectProgress
                        Icon={<GoalIcon height={wp(5)} width={wp(5)} />}
                        progress={usersStatsLoading ? 0 : usersStats?.activeProjects}
                        label={`Performance`}
                    />
                </View>

                <AppSearch
                    label="Filters"
                    search={search}
                    setSearch={setSearch}
                    onPressBtn={() => filterSheetRef.current?.open()}
                />

                {isLoading ? <CustomeLoader /> : <FlatList
                    data={data?.data}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <TeamManagmentCard
                            item={item}
                            onPress={() => navigation.navigate(screenNames.VIEW_TEAM_MEMBER, { item })}
                            onPressBar={() => {
                                setSelectedItem(item);
                                actionSheetRef.current?.open();
                            }}
                        />
                    )}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.listContainer}
                />}


                <AddButton onPress={() => navigation.navigate(screenNames.ADD_TEAM_MEMBER)} />
            </View>


            <RbSheetComponet ref={filterSheetRef} height={hp(42)}>
                <FilterSheet data={FILTER_FIELDS} onApply={handleApplyFilters} />
            </RbSheetComponet>


            <RbSheetComponet ref={actionSheetRef} height={hp(28)}>
                <View style={{ padding: hp(2), gap: hp(2) }}>
                    {ACTIONS.map(({ id, title, icon }) => (
                        <Pressable
                            key={id}
                            style={globalStyles.flexRowGap}
                            onPress={() => handleActionPress(title)}
                        >
                            {icon}
                            <AppText color={colors.black} variant={Variant.body}>
                                {title}
                            </AppText>
                        </Pressable>
                    ))}
                </View>
            </RbSheetComponet>


            <LogoutModal
                isVisible={showDeleteModal}
                onClose={() => setShowDeleteModal(false)}
                Icon={<DelIcon height={wp(6)} width={wp(6)} />}
                label="Delete Team Member"
                description={`This action cannot be undone. This will permanently delete ${selectedItem?.name}’s account and their data from the system.`}
                buttonText={isDeleting ? "Deleting..." : "Delete"}
                onPress={handleDeleteUser}
            />
        </AppWrapper>
    );
};

export default Team;
