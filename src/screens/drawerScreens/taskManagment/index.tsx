import React, { useEffect, useMemo, useRef, useState } from "react";
import { View, FlatList, ActivityIndicator } from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { colors, hp, wp } from "@/theme";
import AppWrapper from "@/core/AppWrapper";
import globalStyles from "@/styles/globalStyles";
import AppSearch from "@/components/AppSearch";
import TabHeader from "@/components/TabHeader";
import { AppText, Pressable, RbSheetComponet } from "@/core";
import { Variant } from "@/core/AppText";
import ProjectProgress from "@/components/ProjectProgress";
import { AiIcon, CalendarWhite, LaoderIcon, UsersWhite } from "@/assets/svg";
import FilterSheet from "@/components/bottomSheets/FilterSheet";
import AddButton from "@/components/AddButton";
import { screenNames } from "@/navigation/screenNames";
import TaskManagmentCard from "@/components/taskManagment/TaskManagmentCard";
import GenerateAiSheet from "@/components/bottomSheets/GenerateAiSheet";
import { useAllTasksQuery } from "@/services/apis/taskSlice";
import { DropDownItem, Task } from "@/navigation/types";
import CustomeLoader from "@/core/CustomeLoader";
import { useDebounce } from "@/hooks/useDebounce";
import { styles } from "./styles";
import { prioritiesData, projectCategories, projectStatus } from "@/utilities/dummyData";
import { useAllProjectsQuery } from "@/services/apis/projectsSlice";

type RootStackParamList = {
    [screenNames.PROJECTS]: undefined;
    [screenNames.ADD_PROJECT]: undefined;
    [screenNames.PROJECT_DETAILS]: { id: string };
    [screenNames.ADD_TASK]: undefined;
    [screenNames.TASK_DETAIL]: { task: Task };
}

const TaskManagment: React.FC = () => {
    const navigation = useNavigation<NavigationProp<RootStackParamList>>()
    const filterSheetRef = useRef<any>(null)
    const generateAiSheet = useRef<any>(null)
    const [search, setSearch] = useState("")
    const [refreshing, setRefreshing] = useState(false)
    const [page, setPage] = useState<number>(1)
    const [tasks, setTasks] = useState<Task[]>([])
    const [filters, setFilters] = useState({ status: "", priority: "", category: "", projectId: "" })
    const [projectPage, setProjectPage] = useState(1)
    const [projectTotalPages, setProjectTotalPages] = useState(1)
    const [projects, setProjects] = useState<[]>([])

    const filterData = [
        { key: "status", label: "Status", data: projectStatus },
        { key: "priority", label: "Priority", data: prioritiesData },
        { key: "category", label: "Category", data: projectCategories },
    ]

    const debouncedSearch = useDebounce(search, 400)

    const {
        data,
        isFetching,
        isLoading,
        refetch,
    } = useAllTasksQuery(
        { page, limit: 10, search: debouncedSearch, ...filters },
        { refetchOnMountOrArgChange: true }
    )

    const { data: projectsRes, isFetching: loadingProjects } = useAllProjectsQuery(
        { page: projectPage, limit: 10 },
        { refetchOnMountOrArgChange: true }
    )

    const handlePressProject = (task: Task) => {
        navigation.navigate(screenNames.TASK_DETAIL, { task })
    }

    const handleLoadMore = () => {
        if (isFetching) return
        if (!data?.pagination) return
        if (page < data.pagination.pages) {
            setPage((prev) => prev + 1)
        }
    }

    const handleRefresh = async () => {
        setRefreshing(true)
        setPage(1)
        await refetch()
        setRefreshing(false)
    }

    const projectList = useMemo(
        () => projects.map((p: DropDownItem) => ({ _id: p._id, name: p.name })),
        [projects]
    )


    const handleApplyFilters = (newFilters: Record<string, any>) => {
        setPage(1)
        setFilters({
            status: newFilters.status?.value ?? "",
            priority: newFilters.priority?.value ?? "",
            category: newFilters.category?.value ?? "",
            projectId: newFilters.projectId?._id ?? ""
        })
        filterSheetRef.current?.close()
    }

    useEffect(() => {
        if (!data) return
        if (page === 1) {
            setTasks(data.data)
        } else {
            setTasks((prev) => [...prev, ...data.data])
        }
    }, [data])

    useEffect(() => {
        if (!projectsRes?.data) return

        setProjectTotalPages(projectsRes.pagination?.totalPages || 1)
        setProjects(prev => projectPage === 1 ? projectsRes.data : [...prev, ...projectsRes.data])
    }, [projectsRes, projectPage])


    useEffect(() => {
        setPage(1)
    }, [debouncedSearch])

    return (
        <AppWrapper>
            <View style={globalStyles.container}>
                {/* Header */}
                <TabHeader backButton notification={false} title="Task Management" />
                {isLoading ? (
                    <CustomeLoader />
                ) : (
                    <>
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
                            data={tasks}
                            keyExtractor={(item) => item._id}
                            renderItem={({ item }) => (
                                <TaskManagmentCard project={item} onPress={handlePressProject} />
                            )}
                            contentContainerStyle={styles.listContainer}
                            showsVerticalScrollIndicator={false}
                            onEndReached={handleLoadMore}
                            onEndReachedThreshold={0.5}
                            refreshing={refreshing}
                            onRefresh={handleRefresh}
                            ListFooterComponent={
                                isFetching && page > 1 ? (
                                    <ActivityIndicator style={{ margin: 16 }} />
                                ) : null
                            }
                        />

                        {/* Floating Add Button */}
                        <AddButton
                            onPress={() => navigation.navigate(screenNames.ADD_TASK)}
                        />
                    </>

                )
                }
            </View>


            {/* Bottom Sheets */}
            <RbSheetComponet ref={filterSheetRef} height={hp(62)}>
                <FilterSheet
                    isTask
                    data={filterData}
                    onApply={handleApplyFilters}
                    projects={projectList}
                    projectPage={projectPage}
                    projectTotalPages={projectTotalPages}
                    loadingProjects={loadingProjects}
                    onLoadMoreProjects={() => setProjectPage((prev) => prev + 1)}
                />
            </RbSheetComponet>

            <RbSheetComponet ref={generateAiSheet} height={hp(38)}>
                <GenerateAiSheet />
            </RbSheetComponet>

        </AppWrapper >
    );
};

export default TaskManagment;
