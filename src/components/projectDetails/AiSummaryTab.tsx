import React from "react";
import { StyleSheet, View } from "react-native";
import { AppButton, AppText, Scrollable } from "@/core";
import { colors, getFontSize, hp, wp } from "@/theme";
import { Variant } from "@/core/AppText";
import globalStyles from "@/styles/globalStyles";
import { AnalyticArrow, CheckGreen, RedAlert, UploadIcon } from "@/assets/svg";
import { fonts } from "@/assets/fonts";
import ProjectDetailsCard from "./ProjectDetailsCard";

interface ReportsTabProps {
  project: any;
}

const TaskList: React.FC<{ tasks: string[] }> = ({ tasks }) => {
  if (!tasks?.length) return null;

  return (
    <View style={{ marginTop: hp(1) }}>
      {tasks.map((task, index) => (
        <View key={index} style={styles.iconRow}>
          <View style={styles.dot} />
          <AppText color={colors.textGray} variant={Variant.caption}>
            {task}
          </AppText>
        </View>
      ))}
    </View>
  );
};

const Section: React.FC<{
  icon: React.ReactNode;
  title: string;
  color: string;
  tasks: string[];
}> = ({ icon, title, color, tasks }) => (
  <View style={{ marginTop: hp(1) }}>
    <View style={globalStyles.flexRowGap}>
      {icon}
      <AppText color={color} variant={Variant.body}>
        {title}
      </AppText>
    </View>
    <TaskList tasks={tasks} />
  </View>
);

const AiSummaryTab: React.FC<ReportsTabProps> = ({ project }) => {
  const sampleTasks = [
    "Authentication system is 75% complete and on track for February 15th deadline",
    "Team productivity is high with consistent 7-8 hour daily contributions",
    "Client communication is active with regular feedback incorporation",
  ];

  return (
    <Scrollable containerStyle={styles.container}>
      {/* Header */}
      <View>
        <View style={[globalStyles.rowJustify, { marginBottom: hp(1) }]}>
          <AppText variant={Variant.regularFontSemiBold}>
            {project?.title || "AI Summary"}
          </AppText>
          <AppButton
            text="Generate New Summary"
            onPress={() => {}}
            style={{
              height: hp(3.5),
              width: wp(52),
              borderRadius: hp(0.5),
            }}
            textStyle={{
              fontFamily: fonts.regular,
              fontSize: getFontSize(12),
            }}
            startIcon={<UploadIcon width={wp(4.5)} height={wp(4.5)} />}
          />
        </View>
        <AppText color={colors.textGray} variant={Variant.caption}>
          Comprehensive AI-generated analysis of project status, team performance,
          and recommendations
        </AppText>
      </View>

      {/* Executive Summary */}
      <View style={styles.cardContainer}>
        <AppText variant={Variant.body}>Executive Summary</AppText>
        <AppText color={colors.textGray} variant={Variant.caption}>
          The E-commerce Platform Development project is currently in the frontend
          development phase with 65% completion. The project demonstrates strong
          momentum with an 85% success rate, though some blockers have been
          identified. The team of 4 members is well-allocated across different
          specializations, with clear leadership structure in place. Recent
          progress shows consistent daily reporting from most team members, with
          authentication system nearing completion and product catalog UI showing
          significant advancement.
        </AppText>
      </View>

      {/* Insights, Risks, Recommendations */}
      <View style={styles.cardContainer}>
        <Section
          icon={<CheckGreen height={wp(5)} width={wp(5)} />}
          title="Key Insights"
          color={colors.green}
          tasks={sampleTasks}
        />
        <Section
          icon={<RedAlert height={wp(5)} width={wp(5)} />}
          title="Risk Factors"
          color={colors.red}
          tasks={sampleTasks}
        />
        <Section
          icon={<AnalyticArrow height={wp(5)} width={wp(5)} />}
          title="Recommendations"
          color={colors.primary}
          tasks={sampleTasks}
        />
      </View>

      {/* Project Details */}
      <AppText style={{ marginTop: hp(2) }} variant={Variant.body}>
        Project Details
      </AppText>
      <ProjectDetailsCard />

      <AppText style={{ marginTop: hp(2) }} variant={Variant.body}>
        Historical Insights
      </AppText>
      <AppText color={colors.textGray} variant={Variant.smallCaption}>
        Historical analysis and insights - Click to expand for detailed view
      </AppText>
      <ProjectDetailsCard />
    </Scrollable>
  );
};

export default AiSummaryTab;

const styles = StyleSheet.create({
  container: {
    paddingVertical: hp(2),
  },
  cardContainer: {
    borderWidth: 1,
    borderColor: colors.borderGray,
    borderRadius: wp(4),
    marginTop: hp(2),
    padding: wp(3),
  },
  iconRow: {
    ...globalStyles.flexRowGap,
    gap: wp(1),
    marginLeft: wp(2),
    alignItems: "flex-start",
  },
  dot: {
    height: wp(1.5),
    width: wp(1.5),
    backgroundColor: colors.gray,
    borderRadius: wp(2),
    marginTop: hp(0.5),
    marginRight: wp(1),
  },
});
