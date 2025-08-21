import React, { useState } from "react";
import { View, FlatList, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { colors, hp, wp } from "@/theme";
import { mockProjects } from "@/utilities/dummyData";
import AppWrapper from "@/core/AppWrapper";
import globalStyles from "@/styles/globalStyles";
import AppSearch from "@/components/AppSearch";
import TabHeader from "@/components/TabHeader";
import ProjectCard from "@/components/ProjectCard";
import { AppText, Pressable, Scrollable } from "@/core";
import { Variant } from "@/core/AppText";

const FILTERS = ["Frontend", "Backend", "Planning", "Design"];

const Projects = () => {
  const navigation = useNavigation<any>();
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("Frontend");

  const handlePressProject = (project: any) => {
    console.log(`Pressed Project: ${project.id} - ${project.title}`);
    // navigation.navigate("ProjectDetailScreen", { item: project });
  };

  return (
    <AppWrapper color={colors.grayBg} statusBarColor={colors.grayBg}>
      <View style={globalStyles.container}>
        {/* Header */}
        <TabHeader
          title="Hello Furqan"
          home
          onNotificationPress={() => console.log("Notification Pressed")}
        />

      </View>
    </AppWrapper>
  );
};

export default Projects;

// ---------- Styles ----------
const styles = StyleSheet.create({
  filterContainer: {
    marginTop: hp(1),
    marginBottom: hp(3.5),
    gap: wp(2),
  },
  filterButton: {
    paddingHorizontal: wp(4),
    height: hp(3.6),
    borderRadius: hp(2),
    alignItems: "center",
    justifyContent: "center",
  },
  filterButtonActive: {
    backgroundColor: colors.primary,
  },
  filterButtonInactive: {
    backgroundColor: colors.grayBg,
    borderWidth: 1,
    borderColor: colors.borderGray,
  },
});
