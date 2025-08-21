import React, { useState } from "react";
import { View, FlatList, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { colors, hp, wp } from "@/theme";
import { mockProjects, projectsFIlter } from "@/utilities/dummyData";
import AppWrapper from "@/core/AppWrapper";
import globalStyles from "@/styles/globalStyles";
import AppSearch from "@/components/AppSearch";
import TabHeader from "@/components/TabHeader";
import ProjectCard from "@/components/ProjectCard";
import { AppText, Pressable, Scrollable } from "@/core";
import { Variant } from "@/core/AppText";
import { styles } from "./styles";
import SelectionModal from "@/components/SelectionModal";

const FILTERS = ["Frontend", "Backend", "Planning", "Design"];

const ProjectDetails = () => {
  const navigation = useNavigation<any>();
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("Frontend");
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [selectionType, setSelectionType] = useState({});
  const handlePressProject = (project: any) => {
    console.log(`Pressed Project: ${project.id} - ${project.title}`);
    // navigation.navigate("ProjectDetailScreen", { item: project });
  };

  return (
    <AppWrapper color={colors.grayBg} statusBarColor={colors.grayBg}>
      <View style={globalStyles.container}>
        {/* Header */}
        <TabHeader
          title="Projects"
          onNotificationPress={() => console.log("Notification Pressed")}
        />

        {/* Search */}
        <AppSearch search={search} setSearch={setSearch} onPressFilter={() => setShowFilterModal(true)} />

        {/* Scrollable Filters */}
        <Scrollable horizontal containerStyle={styles.filterContainer}>
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <Pressable
                key={filter}
                onPress={() => setActiveFilter(filter)}
                style={[
                  styles.filterButton,
                  isActive ? styles.filterButtonActive : styles.filterButtonInactive,
                ]}
              >
                <AppText
                  color={isActive ? colors.white : colors.black}
                  variant={Variant.bodyMedium}
                >
                  {filter}
                </AppText>
              </Pressable>
            );
          })}
        </Scrollable>

        {/* Projects List */}
        <FlatList
          data={mockProjects}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ProjectCard project={item} onPress={handlePressProject} />
          )}
          showsVerticalScrollIndicator={false}
        />
      </View>
      <SelectionModal
        isVisible={showFilterModal}
        title="Filter"
        buttonText="Save"
        onClose={() => setShowFilterModal(false)}
        data={projectsFIlter}
        onPressSave={() => { setSelectionType(activeFilter), setShowFilterModal(false) }}
        selectedOption={activeFilter}
        onPress={(option) => setActiveFilter(option)}
      />
    </AppWrapper>
  );
};

export default ProjectDetails;

// ---------- Styles ----------

