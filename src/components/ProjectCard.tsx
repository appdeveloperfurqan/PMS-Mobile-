import React from "react";
import { StyleSheet, View, TouchableOpacity } from "react-native";
import { AppText, Pressable } from "@/core";
import { colors, wp, hp, getFontSize } from "@/theme";
import { getStatusColor } from "@/utilities/helperFunctions";
import globalStyles from "@/styles/globalStyles";
import { CalendarIcon } from "@/assets/svg";
import { Variant } from "@/core/AppText";
import moment from "moment";
import { useNavigation } from "@react-navigation/native";
import { screenNames } from "@/navigation/screenNames";
import TagCard from "./projectDetails/TagCard";


const ProjectCard = ({ project, onPress }: { project: any; onPress: (p: any) => void }) => {
  // console.log("Projects Card:", project);
  const statusColor = getStatusColor(project.priority);
  const startDate = moment(project.startDate).format("MMM D, YYYY");
  const endDate = moment(project.endDate).format("MMM D, YYYY");
  const navigation = useNavigation<any>();

  return (
    <Pressable
      style={styles.card}
      activeOpacity={0.8}
      onPress={() => navigation.navigate(screenNames.PROJECT_DETAILS, { project })}
    >
      {/* Header */}
      <View style={styles.rowBetween}>
        <AppText style={styles.title}>{project?.name}</AppText>
        <TagCard label={project.priority} textColor={statusColor.color} bgColor={statusColor.backgroundColor} />
      </View>

      {/* Description */}
      <AppText numberOfLines={2} style={styles.description} variant={Variant.caption}>
        {project.description}
      </AppText>

      {/* Backend & Team */}
      <View style={[globalStyles.rowJustify, { marginTop: hp(0.4) }]}>
        <View style={globalStyles.flexRowGap}>
          <AppText color={colors.textGray} variant={Variant.caption}>Backend:</AppText>
          <AppText color={colors.black} variant={Variant.caption}>{project?.backendTechnology}</AppText>
        </View>
        <View style={globalStyles.flexRowGap}>
          <AppText color={colors.textGray} variant={Variant.caption}>Team:</AppText>
          <AppText color={colors.black} variant={Variant.caption}>{project?.assignedTeam?.length}</AppText>
        </View>
      </View>

      {/* Dates */}
      <View style={{ marginVertical: hp(1) }}>
        <View style={globalStyles.flexRowGap}>
          <CalendarIcon height={wp(4)} width={wp(4)} />
          <AppText color={colors.textGray} variant={Variant.caption}> 
            {startDate} - {endDate}
          </AppText>
        </View>
      </View>

      {/* Tags */}
      <View style={styles.tagsRow}>
        <TagCard label={project?.status} bgColor={colors?.offwhite1} textColor={colors?.black} />
        <TagCard label={project?.platform} bgColor={colors?.lightGreen} textColor={colors?.green} />
      </View>
    </Pressable>
  );
};

export default ProjectCard;



const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: colors.borderGray,
    borderRadius: wp(4),
    // marginTop: hp(2),
    gap: hp(0.2),
    padding: wp(3),
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: hp(0.8),
  },
  title: {
    fontSize: getFontSize(15),
    fontWeight: "600",
    color: colors.black,
    flex: 1,
    marginRight: wp(2),
  },
  description: {
    color: colors.textGray,
    marginBottom: hp(1),
  },
  tagsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: hp(0.5),
  },
  tag: {
    paddingHorizontal: wp(2.5),
    paddingVertical: hp(0.4),
    borderRadius: wp(2),
    marginRight: wp(1.5),
    marginBottom: hp(0.8),
    borderWidth: 1,
    borderColor: colors.borderGray,
  },
  tagText: {
    color: colors.black,
  },
});
