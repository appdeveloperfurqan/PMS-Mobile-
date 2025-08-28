import React, { useRef, useState } from "react";
import { View, FlatList } from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { colors, hp, wp } from "@/theme";
import { mockProjects } from "@/utilities/dummyData";
import AppWrapper from "@/core/AppWrapper";
import globalStyles from "@/styles/globalStyles";
import AppSearch from "@/components/AppSearch";
import TabHeader from "@/components/TabHeader";
import { RbSheetComponet } from "@/core";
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
import GenerateAiSheet from "@/components/bottomSheets/GenerateAiSheet";
import ReportCard from "@/components/reports/ReportCard";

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

const Reports: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const filterSheetRef = useRef<any>(null);
  const generateAiSheet = useRef<any>(null);

  const [search, setSearch] = useState("");

  const handlePressProject = (project: Project) => {
    console.log(`Pressed Project: ${project.id} - ${project.title}`);
    navigation.navigate(screenNames.REPORT_DETAIL);
  };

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


        <FlatList
          data={mockProjects?.[0]?.tasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ReportCard project={item} onPress={handlePressProject} />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
        />


        <AddButton onPress={() => navigation.navigate(screenNames.ADD_REPORT)} />
      </View>


      <RbSheetComponet ref={filterSheetRef} height={hp(52)}>
        <FilterSheet />
      </RbSheetComponet>
      <RbSheetComponet ref={generateAiSheet} height={hp(38)}>
        <GenerateAiSheet />
      </RbSheetComponet>
    </AppWrapper>
  );
};

export default Reports;
