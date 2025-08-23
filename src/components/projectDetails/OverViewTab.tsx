import React from "react";
import { StyleSheet, View } from "react-native";
import { AppText, Scrollable } from "@/core";
import { colors, wp, hp, getFontSize } from "@/theme";
import { Variant } from "@/core/AppText";
import ProjectProgress from "../ProjectProgress";
import globalStyles from "@/styles/globalStyles";
import ProjectTimeline from "./ProjectTimeline";
import ProjectDetailsCard from "./ProjectDetailsCard";
import { CalendarWhite, LaoderIcon, UsersWhite } from "@/assets/svg";

// ---------- Main Card ----------
const OverViewTab = ({
  project,
  onPress,
}: {
  project: any;
  onPress: (p: any) => void;
}) => {
  return (
    <Scrollable containerStyle={styles.container}>
      {/* Title */}
      <AppText variant={Variant.regularFontSemiBold}>
        {project?.title || "E-commerce Platform Development"}
      </AppText>

      {/* Tags */}
      <View style={styles.tagsRow}>
        <Tag label={project?.platForm || "Platform"} borderColor={colors.blue} />
        <Tag label={project?.status || "Status"} borderColor={colors.orange} />
      </View>

      {/* Description */}
      <AppText color={colors.textGray} variant={Variant.body}>
        {project?.description ||
          "Complete e-commerce solution with modern UI/UX and advanced features"}
      </AppText>

      {/* Timeline */}
      <ProjectTimeline
        items={[
          { label: "August 8th, 2024 - 9.30 AM", completed: true },
          { label: "August 25th, 2024 - 9.30 AM", completed: true },
          { label: "August 25th, 2024 - 9.30 AM", completed: false },
        ]}
      />

      {/* Divider */}
      <View style={styles.divider} />

      {/* Progress rows */}
      <View style={styles.rowBetween}>
        <ProjectProgress bar Icon={<LaoderIcon height={wp(5)} width={wp(5)} />} progress item={project} />
        <ProjectProgress Icon={<UsersWhite height={wp(5)} width={wp(5)} />} item={project} users />
      </View>

      <View style={styles.rowBetween}>
        <ProjectProgress item={project} check />
        <ProjectProgress Icon={<CalendarWhite height={wp(5)} width={wp(5)} />} item={project} calendar />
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
          {project?.requirements ||
            "Build a modern e-commerce platform with user authentication, product catalog, shopping cart, payment integration, and admin dashboard. Must be responsive and support both web and mobile platforms."}
        </AppText>
      </View>

      {/* Project Details (separate component) */}
      <ProjectDetailsCard label="Project Details" project={project} divider />

      {/* Project Dates */}
      <View style={styles.cardContainer}>
        <AppText color={colors.black} variant={Variant.regularFontBold}>
          Project Dates
        </AppText>
        <View style={[globalStyles.rowJustify, styles.summaryRow]}>
          <AppText variant={Variant.caption}>Overall Progress</AppText>
          <AppText color={colors.black} variant={Variant.caption}>
            {project?.progress || 65}%
          </AppText>
        </View>
        <View style={globalStyles.progressBg}>
          <View
            style={[
              globalStyles.progressFill,
              { width: `${project?.progress || 65}%` },
            ]}
          />
        </View>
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

// ---------- Reusable Tag ----------
const Tag = ({ label, borderColor }: { label: string; borderColor: string }) => (
  <View style={[styles.tag, { borderColor: borderColor ?? colors.borderGray }]}>
    <AppText style={styles.tagText} variant="caption">
      {label}
    </AppText>
  </View>
);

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
    fontSize: getFontSize(12),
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
  summaryRow: {
    width: "100%",
    marginTop: hp(0.2),
  },
});
