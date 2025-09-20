import React, { useEffect, useRef, useState } from "react";
import { View, FlatList, ActivityIndicator } from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { hp, wp } from "@/theme";
import { reportStatus, typeFilterType } from "@/utilities/dummyData";
import AppWrapper from "@/core/AppWrapper";
import globalStyles from "@/styles/globalStyles";
import AppSearch from "@/components/AppSearch";
import TabHeader from "@/components/TabHeader";
import { RbSheetComponet } from "@/core";
import ProjectProgress from "@/components/ProjectProgress";
import { styles } from "./styles";
import {
  CalendarWhite,
  LaoderIcon,
  UsersWhite,
} from "@/assets/svg";
import FilterSheet from "@/components/bottomSheets/FilterSheet";
import AddButton from "@/components/AddButton";
import { screenNames } from "@/navigation/screenNames";
import GenerateAiSheet from "@/components/bottomSheets/GenerateAiSheet";
import ReportCard from "@/components/reports/ReportCard";
import { useAllReportsQuery } from "@/services/apis/reportApi";
import { DailyReport } from "@/navigation/types";
import { useDebounce } from "@/hooks/useDebounce";
import CustomeLoader from "@/core/CustomeLoader";

type RootStackParamList = {
  [screenNames.REPORT_DETAIL]: { report: DailyReport };
  [screenNames.ADD_REPORT]: undefined;
}

const Reports: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const filterSheetRef = useRef<any>(null);
  const generateAiSheet = useRef<any>(null);
  const [search, setSearch] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [page, setPage] = useState<number>(1);
  const [reports, setReports] = useState<DailyReport[]>([]);

  const [filters, setFilters] = useState({ status: "", type: "", projectId: "" })

  const debouncedSearch = useDebounce(search, 400)

  const filterData = [
    { key: "status", label: "Status", data: reportStatus },
    { key: "type", label: "Type", data: typeFilterType },
  ]

  const {
    data,
    isFetching,
    isLoading,
    refetch,
  } = useAllReportsQuery(
    { page, limit: 10, search: debouncedSearch, ...filters },
    { refetchOnMountOrArgChange: true }
  )

  const handlePressReport = (report: DailyReport) => {
    navigation.navigate(screenNames.REPORT_DETAIL, { report })
  }

  const handleLoadMore = () => {
    if (isFetching) return
    if (!data?.pagination) return
    if (page < data.pagination.totalPages) {
      setPage((prev) => prev + 1)
    }
  }

  const handleRefresh = async () => {
    setRefreshing(true)
    setPage(1)
    await refetch()
    setRefreshing(false)
  }

  const handleApplyFilters = (newFilters: Record<string, any>) => {
    setPage(1)
    setFilters({
      status: newFilters.status?.value ?? "",
      type: newFilters.type?.value ?? "",
      projectId: newFilters.projectId?._id ?? ""
    })
    filterSheetRef.current?.close()
  }

  useEffect(() => {
    if (!data) return;
    if (page === 1) {
      setReports(data.data);
    } else {
      setReports((prev) => [...prev, ...data.data]);
    }
  }, [data, page]);

  return (
    <AppWrapper>
      <View style={globalStyles.container}>
        <TabHeader backButton notification={false} title="Reports & Analytics" />
        {isLoading ? (
          <CustomeLoader />
        ) : (
          <>
            <View style={styles.rowBetween}>
              <ProjectProgress
                Icon={<LaoderIcon height={wp(5)} width={wp(5)} />}
                progress
              // item={{}}
              />
              <ProjectProgress
                Icon={<UsersWhite height={wp(5)} width={wp(5)} />}
                // item={{}}
                users
              />
            </View>

            <View style={styles.rowBetween}>
              <ProjectProgress
                // item={{}}
                check />
              <ProjectProgress
                Icon={<CalendarWhite height={wp(5)} width={wp(5)} />}
                // item={{}}
                calendar
              />
            </View>

            <AppSearch
              label="Filters"
              search={search}
              setSearch={setSearch}
              onPressBtn={() => filterSheetRef.current.open()}
            />

            <FlatList
              data={reports}
              keyExtractor={(item) => item._id}
              renderItem={({ item }) => (
                <ReportCard report={item} onPress={() => handlePressReport(item)} />
              )}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.listContainer}
              refreshing={refreshing}
              onRefresh={handleRefresh}
              onEndReached={handleLoadMore}
              onEndReachedThreshold={0.5}
              ListFooterComponent={
                isFetching && page > 1 ? (
                  <ActivityIndicator style={{ margin: 16 }} />
                ) : null
              }
            />

            <AddButton onPress={() => navigation.navigate(screenNames.ADD_REPORT)} />
          </>
        )}
      </View>

      <RbSheetComponet ref={filterSheetRef} height={hp(52)}>
        <FilterSheet
          isReport
          data={filterData}
          onApply={handleApplyFilters}
        />
      </RbSheetComponet>
      <RbSheetComponet ref={generateAiSheet} height={hp(38)}>
        <GenerateAiSheet />
      </RbSheetComponet>
    </AppWrapper>
  );
};

export default Reports;
