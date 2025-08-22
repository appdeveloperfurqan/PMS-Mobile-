import React from "react";
import { FlatList, StyleSheet, View, Image, TextInput } from "react-native";
import { AppText, Pressable, Scrollable } from "@/core";
import { colors, wp, hp } from "@/theme";
import { Variant } from "@/core/AppText";
import images from "@/assets/images";
import globalStyles from "@/styles/globalStyles";
import {
  CalendarGray,
  CheckCurved,
  FilterIcon,
  PasueCurved,
  SearchIcon,
  UserGray,
} from "@/assets/svg";
import TagCard from "./TagCard";
import ProjectTaskCard from "./ProjectTaskCard";

interface TasksTabProps {
  project: any;
  onPress: (item: any) => void;
}

const TasksTab: React.FC<TasksTabProps> = ({ project, onPress }) => {


  return (
    <Scrollable containerStyle={styles.container}>
      {/* Title */}
      <AppText variant={Variant.regularFontSemiBold}>
        {project?.title || "Project Tasks"}
      </AppText>
      <AppText color={colors.textGray} variant={Variant.body}>
        Team members assigned to this project with their roles and time allocation
      </AppText>

      {/* Search + Filter */}
      <View style={styles.searchContainer}>
        <View style={globalStyles.flexRowGap}>
          <SearchIcon height={wp(5)} width={wp(5)} />
          <TextInput
            autoCapitalize="sentences"
            placeholder="Search tasks..."
            style={styles.input}
            placeholderTextColor={colors.grayOverlay}
          />
        </View>
        <Pressable>
          <FilterIcon height={wp(5)} width={wp(5)} />
        </Pressable>
      </View>

      {/* Example Task Card */}
      <ProjectTaskCard task={{}} onPress={onPress} />
    </Scrollable>
  );
};

export default TasksTab;

const styles = StyleSheet.create({
  container: {
    paddingVertical: hp(2),
  },
  item: {
    padding: hp(1.5),
    borderRadius: wp(4),
    borderWidth: 1,
    borderColor: colors.borderGray2,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  image: {
    width: hp(5),
    height: hp(5),
    borderRadius: hp(2.5),
  },
  textContainer: {
    paddingHorizontal: wp(2),
    flex: 1,
    gap: hp(0.5),
  },
  timeContainer: {
    justifyContent: "space-between",
    height: hp(4),
  },
  input: {
    width: wp(70),
  },
  searchContainer: {
    marginTop: hp(1),
    padding: hp(1.5),
    borderWidth: 1,
    borderColor: colors.borderGray,
    borderRadius: wp(2),
    ...globalStyles.rowJustify,
  },
  cardContainer: {
    borderWidth: 1,
    borderColor: colors.borderGray,
    borderRadius: wp(4),
    marginTop: hp(2),
    gap: hp(1),
    padding: wp(3),
  },
  iconRow: {
    ...globalStyles.flexRowGap,
    gap: wp(1),
  },
  summaryRow: {
    width: "100%",
    marginTop: hp(0.2),
  },
});
