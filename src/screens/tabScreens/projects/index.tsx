import React, { useCallback, useEffect, useRef, useState } from "react";
import { View, FlatList } from "react-native";
import { useNavigation, NavigationProp, useFocusEffect, DrawerActions } from "@react-navigation/native";
import { colors, hp, wp } from "@/theme";
import AppWrapper from "@/core/AppWrapper";
import globalStyles from "@/styles/globalStyles";
import AppSearch from "@/components/AppSearch";
import TabHeader from "@/components/TabHeader";
import ProjectCard from "@/components/ProjectCard";
import { Pressable, RbSheetComponet } from "@/core";
import { styles } from "./styles";
import ProjectProgress from "@/components/ProjectProgress";
import { BarIcon, CalendarWhite, FilterIcon, FolderIcon, GoalIcon, UsersWhite } from "@/assets/svg";
import FilterSheet from "@/components/bottomSheets/FilterSheet";
import AddButton from "@/components/AddButton";
import { screenNames } from "@/navigation/screenNames";
import { useAllProjectsQuery, useGetProjectsStatsQuery } from "@/services/apis/projectsSlice";
import { prioritiesData, projectStatus } from "@/utilities/dummyData";
import CustomeLoader from "@/core/CustomeLoader";
import { useDispatch, useSelector } from "react-redux";
import { clearUsers, selectUsersBulk } from "@/store/selectUsers";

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

const Projects: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const filterSheetRef = useRef<any>(null);
  const dispatch = useDispatch();
  const handleDrawerOpen = () => navigation.dispatch(DrawerActions.openDrawer())

  const userInfo = useSelector((state: any) => state.auth.userInfo);
  const filterData = [
    { key: "status", label: "Status", data: projectStatus },
    { key: "priority", label: "Priority", data: prioritiesData },
  ]
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({ status: "", priority: "" });
  useFocusEffect(
    useCallback(() => {
      console.log('Projects useFocusEffect')
      dispatch(clearUsers())
    }, [])
  )
  const { data: projectData, isLoading } = useAllProjectsQuery(
    { page: 1, limit: 10, ...filters },
    { refetchOnMountOrArgChange: true }
  );

  const { data: stats, isLoading: statsLoading } = useGetProjectsStatsQuery({});

  const handlePressProject = (project: Project) => {
    navigation.navigate("ProjectDetailScreen", { id: project.id });
  };

  const handleApplyFilters = (newFilters: any) => {
    setFilters({
      status: newFilters.status?.value || "",
      priority: newFilters.priority?.value || "",
    });
    filterSheetRef.current?.close();
  };
  console.log("userInfo:::::", userInfo?.role)
  return (
    <AppWrapper >
      <View style={[globalStyles.container, { paddingBottom: 0 }]}>

        <TabHeader
          title="Projects"
          onNotificationPress={() => console.log("Notification Pressed")}
          leftIcon={
            <Pressable onPress={handleDrawerOpen}>
              <BarIcon height={wp(6)} width={wp(6)} />
            </Pressable>
          }

        />

        {/* Project Stats */}
        <View style={styles.rowBetween}>
          <ProjectProgress
            Icon={<FolderIcon height={wp(5)} width={wp(5)} />}
            progress={stats?.data?.activeProjects?.count}
            label="Active Projects"
          />
          <ProjectProgress
            Icon={<UsersWhite height={wp(5)} width={wp(5)} />}
            progress={stats?.data?.teamMembers?.count}
            users
            label="Team Members"
          />
        </View>

        <View style={styles.rowBetween}>
          <ProjectProgress
            Icon={<CalendarWhite height={wp(5)} width={wp(5)} />}
            progress={`${stats?.data?.onSchedule?.percentage || 0}%`}
            label="On Schedule"
          />
          <ProjectProgress
            Icon={<GoalIcon height={wp(5)} width={wp(5)} />}
            progress={`${stats?.data?.completionRate?.percentage || 0}%`}
            label="Completion Rate"
          />
        </View>

        <AppSearch
          label="Filters"
          search={search}
          setSearch={setSearch}
          onPressBtn={() => filterSheetRef.current?.open()}
        />
        <View style={{ flex: 1 }}>
          {
            isLoading ? <CustomeLoader /> :
              <FlatList
                data={projectData?.data}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <ProjectCard project={item} onPress={handlePressProject} />
                )}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ gap: hp(1), paddingBottom: hp(2) }}
              />
          }
        </View>

      </View>

      {(userInfo?.role === 'admin' || userInfo?.role === 'pm') && <AddButton onPress={() => navigation.navigate(screenNames.ADD_PROJECT)} />}

      <RbSheetComponet ref={filterSheetRef} height={hp(41)}>
        <FilterSheet
          data={filterData}
          onApply={handleApplyFilters} />
      </RbSheetComponet>

    </AppWrapper >
  );
};

export default Projects;
