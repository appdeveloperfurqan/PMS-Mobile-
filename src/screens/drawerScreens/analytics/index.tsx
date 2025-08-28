import React, { useRef, useState } from "react";
import { View, FlatList } from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { colors, hp, wp } from "@/theme";
import { mockProjects } from "@/utilities/dummyData";
import AppWrapper from "@/core/AppWrapper";
import globalStyles from "@/styles/globalStyles";
import AppSearch from "@/components/AppSearch";
import TabHeader from "@/components/TabHeader";
import { AppText, RbSheetComponet, Scrollable } from "@/core";
import ProjectProgress from "@/components/ProjectProgress";
import { styles } from "./styles";
import {
  AiIcon,
  BrainIcon,
  CalendarWhite,
  LaoderIcon,
  UsersWhite,
} from "@/assets/svg";
import FilterSheet from "@/components/bottomSheets/FilterSheet";
import AddButton from "@/components/AddButton";
import { screenNames } from "@/navigation/screenNames";
import GenerateAiSheet from "@/components/bottomSheets/GenerateAiSheet";
import ReportCard from "@/components/reports/ReportCard";
import TabsView, { TabItem } from "@/components/TabsView";
import { Variant } from "@/core/AppText";
import { BarChart } from "react-native-gifted-charts";
import ProjectDetailsCard from "@/components/projectDetails/ProjectDetailsCard";
import RevenueAnalyticsTab from "@/components/analytics/RevenueAnalyticsTab";
import ProjectAnalyticsTab from "@/components/analytics/ProjectAnalyticsTab";
import PerformanceAnalyticTab from "@/components/analytics/PerformanceAnalyticTab";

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

const Analytics: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const filterSheetRef = useRef<any>(null);
  const generateAiSheet = useRef<any>(null);

  const [search, setSearch] = useState("");

  const handlePressProject = (project: Project) => {
    console.log(`Pressed Project: ${project.id} - ${project.title}`);
    navigation.navigate(screenNames.REPORT_DETAIL);
  };
  const barData = [
    { value: 250, label: 'M' },
    { value: 500, label: 'T', frontColor: '#177AD5' },
    { value: 745, label: 'W', frontColor: '#177AD5' },
    { value: 320, label: 'T' },
    { value: 600, label: 'F', frontColor: '#177AD5' },
    { value: 256, label: 'S' },
    { value: 300, label: 'S' },
  ];
  const tabs: TabItem[] = [
    {
      key: "revenue",
      title: "Revenue",
      component: () =>
        <RevenueAnalyticsTab />,
    },
    {
      key: "projects",
      dots: true,
      title: "Projects",
      component: () => <ProjectAnalyticsTab />,
    },
    {
      key: "teamPerformance",
      dots: true,
      title: "Performance",
      component: () => <PerformanceAnalyticTab />,
    },

  ]

  return (
    <AppWrapper color={colors.grayBg} statusBarColor={colors.grayBg}>
      <View style={globalStyles.container}>

        <TabHeader backButton notification={false} title="Reports & Analytics" />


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



        <AppSearch
          label="Filters"
          search={search}
          setSearch={setSearch}
          onPressBtn={() => filterSheetRef.current.open()}
        />

        <TabsView width={92} tabs={tabs} />

      </View>

      <RbSheetComponet ref={filterSheetRef} height={hp(52)}>
        <FilterSheet />
      </RbSheetComponet>

    </AppWrapper>
  );
};

export default Analytics;
