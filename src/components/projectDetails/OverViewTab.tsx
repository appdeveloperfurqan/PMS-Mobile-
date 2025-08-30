import React from "react";
import { StyleSheet, View } from "react-native";
import { AppText, Scrollable } from "@/core";
import { colors, wp, hp, getFontSize } from "@/theme";
import { Variant } from "@/core/AppText";
import ProjectProgress from "../ProjectProgress";
import globalStyles from "@/styles/globalStyles";
import ProjectTimeline from "./ProjectTimeline";
import ProjectDetailsCard from "./ProjectDetailsCard";
import { CalendarWhite, FolderIcon, GoalIcon, LaoderIcon, UsersWhite } from "@/assets/svg";
import TagCard from "./TagCard";
import moment from "moment";
import ProgressBar from "../ProgressBar";

const OverViewTab = ({
  project,
  onPress,
}: {
  project: any;
  onPress: (p: any) => void;
}) => {
  const createdDate = moment(project?.startDate).format("MMM D, YYYY h:mm A");
  const startDate = moment(project?.startDate).format("MMM D, YYYY h:mm A");
  const endDate = moment(project?.endDate).format("MMM D, YYYY h:mm A");
  console.log("project:::::::::  ", project);
  const checkDate = (date: string) => {
    if (moment(date).isBefore(moment(new Date()))) {
      return moment(date).format("MMM D, YYYY h:mm A");
    }
  }

  return (
    <Scrollable containerStyle={styles.container}>
      {/* Title */}
      <AppText variant={Variant.regularFontSemiBold}>
        {project?.name}
      </AppText>

      {/* Tags */}
      <View style={styles.tagsRow}>
        <TagCard label={project?.status} bgColor={colors?.offwhite1} textColor={colors?.black} />
        <TagCard label={project?.platform} bgColor={colors?.lightGreen} textColor={colors?.green} />
      </View>

      {/* Description */}
      <AppText color={colors.textGray} variant={Variant.body}>
        {project?.description}
      </AppText>

      {/* Timeline */}
      <ProjectTimeline
        items={[
          { label: createdDate, completed: checkDate(project?.createdAt) },
          { label: startDate, completed: checkDate(project?.startDate) },
          { label: endDate, completed: checkDate(project?.endDate) },
        ]}
      />

      {/* Divider */}
      <View style={styles.divider} />

      {/* Progress rows */}
      <View style={styles.rowBetween}>
        <ProjectProgress
          Icon={<LaoderIcon height={wp(5)} width={wp(5)} />}
          progress={project?.progress}
          label="Progress"
          bar
        />
        <ProjectProgress
          Icon={<UsersWhite height={wp(5)} width={wp(5)} />}
          progress={project?.assignedTeam?.length}
          users
          label="Team Size"
        />
      </View>

      <View style={styles.rowBetween}>
        <ProjectProgress
          check
          progress={`${project?.successRate || 0}%`}
          label="Success Rate"
        />
        <ProjectProgress
          Icon={<GoalIcon height={wp(5)} width={wp(5)} />}
          progress={moment(project?.endDate).format("MMM D")}
          label="End Date"
        />
      </View>

      {/* Requirements */}
      <View style={styles.cardContainer}>
        <AppText color={colors.black} variant={Variant.regularFontBold}>
          Requirements
        </AppText>
        <AppText
          style={{ lineHeight: getFontSize(24) }}
          color={colors.textGray}
          variant={Variant.body}
        >
          {project?.requirements}
        </AppText>
      </View>

      {/* Project Details (separate component) */}
      <ProjectDetailsCard label="Project Details" project={project} divider />

      {/* Project Dates */}
      <View style={styles.cardContainer}>
        <AppText color={colors.black} variant={Variant.regularFontBold}>
          Project Dates
        </AppText>
        <ProgressBar progress={project?.progress} />
        <View style={[globalStyles.rowJustify, styles.summaryRow]}>
          <AppText color={colors.textGray} variant={Variant.caption}>
            Start: Dec 31, 2023
          </AppText>
          <AppText color={colors.textGray} variant={Variant.caption}>
            End: Jun 29, 2024
          </AppText>
        </View>
      </View>
    </Scrollable>
  );
};


export default OverViewTab;

const styles = StyleSheet.create({
  container: {
    paddingVertical: hp(2),
  },
  tagsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: hp(0.5),
  },
  divider: {
    height: 1,
    backgroundColor: colors.borderGray2,
    marginTop: hp(1.5),
    marginBottom: hp(0.5),
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: hp(1.5),
  },
  cardContainer: {
    borderWidth: 1,
    borderColor: colors.borderGray2,
    borderRadius: wp(4),
    marginTop: hp(2),
    gap: hp(1),
    padding: wp(3),
  },
});
