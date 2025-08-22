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

// ---------- Reusable Subcomponents ----------

const Tag = ({ label, borderColor }: { label: string, borderColor: string }) => (
  <View style={[styles.tag, { borderColor: borderColor ?? colors.borderGray }]}>
    <AppText style={styles.tagText} variant="caption">
      {label}
    </AppText>
  </View>
);

// ---------- Main Card ----------

const ProjectCard = ({ project, onPress }: { project: any; onPress: (p: any) => void }) => {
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
        <AppText style={styles.title}>{project.title}</AppText>
        <View
          style={[
            styles.tag,
            { backgroundColor: statusColor?.backgroundColor, borderWidth: 0 },
          ]}
        >
          <AppText color={statusColor.color} variant="caption">
            {project.priority.toUpperCase()}
          </AppText>
        </View>
      </View>

      {/* Description */}
      <AppText numberOfLines={2} style={styles.description} variant={Variant.caption}>
        {project.description}
      </AppText>

      {/* Backend & Team */}
      <View style={[globalStyles.rowJustify, { marginTop: hp(0.4) }]}>
        <View style={globalStyles.flexRowGap}>
          <AppText color={colors.textGray} variant={Variant.caption}>Backend:</AppText>
          <AppText color={colors.black} variant={Variant.caption}>{project?.backend}</AppText>
        </View>
        <View style={globalStyles.flexRowGap}>
          <AppText color={colors.textGray} variant={Variant.caption}>Team:</AppText>
          <AppText color={colors.black} variant={Variant.caption}>{project?.team?.length}</AppText>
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
        <Tag label={project.status} borderColor={colors?.orange} />
        <Tag label={project.platForm} />
      </View>
    </Pressable>
  );
};

export default ProjectCard;



const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: wp(3),
    padding: wp(4),
    marginBottom: hp(1.5),
    borderWidth: 1,
    borderColor: colors.borderGray,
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
