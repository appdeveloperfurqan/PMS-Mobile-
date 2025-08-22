import React from "react";
import { StyleSheet, View } from "react-native";
import { AppText, Scrollable } from "@/core";
import { colors, hp, wp } from "@/theme";
import { Variant } from "@/core/AppText";
import globalStyles from "@/styles/globalStyles";
import TagCard from "./TagCard";
import { CalendarGray } from "@/assets/svg";

interface ReportsTabProps {
  project: any;
}

interface ReportCardProps {
  name: string;
  status: { label: string; bgColor: string; textColor: string };
  hours: string;
  date: string;
  completedTasks?: string[];
  currentTasks?: string[];
}

const TaskList: React.FC<{ title: string; tasks: string[] }> = ({ title, tasks }) => {
  if (!tasks?.length) return null;

  return (
    <>
      <AppText color={colors.black} variant={Variant.caption}>
        {title}
      </AppText>
      {tasks.map((task, index) => (
        <View key={index} style={styles.iconRow}>
          <View style={styles.dot} />
          <AppText color={colors.textGray} variant={Variant.caption}>
            {task}
          </AppText>
        </View>
      ))}
    </>
  );
};

const ReportCard: React.FC<ReportCardProps> = ({
  name,
  status,
  hours,
  date,
  completedTasks = [],
  currentTasks = [],
}) => {
  return (
    <View style={styles.cardContainer}>
      {/* Header */}
      <View style={globalStyles.rowJustify}>
        <View style={globalStyles.flexRowGap}>
          <AppText color={colors.black} variant={Variant.regularFont}>
            {name}
          </AppText>
          <TagCard
            style={{ marginBottom: 0 }}
            label={status.label}
            textColor={status.textColor}
            bgColor={status.bgColor}
          />
        </View>
        <AppText color={colors.textGray} variant={Variant.caption}>
          {hours}
        </AppText>
      </View>

      {/* Date */}
      <View style={globalStyles.flexRowGap}>
        <CalendarGray height={wp(4)} width={wp(4)} />
        <AppText color={colors.textGray} variant={Variant.caption}>
          {date}
        </AppText>
      </View>

      {/* Tasks */}
      <TaskList title="Tasks Completed:" tasks={completedTasks} />
      <TaskList title="Current Tasks:" tasks={currentTasks} />
    </View>
  );
};

const ReportsTab: React.FC<ReportsTabProps> = ({ project }) => {
  return (
    <Scrollable containerStyle={styles.container}>
      {/* Title */}
      <AppText variant={Variant.regularFontSemiBold}>
        {project?.title || "Daily Reports"}
      </AppText>
      <AppText color={colors.textGray} variant={Variant.body}>
        Team member daily progress reports
      </AppText>

      {/* Cards */}
      <ReportCard
        name="Mike Chen"
        status={{ label: "Submitted", bgColor: colors.black, textColor: colors.white }}
        hours="8h Worked"
        date="Aug 17, 2023"
        completedTasks={[
          "Completed login form validation",
          "Setup project architecture",
          "Integrated API authentication",
        ]}
        currentTasks={["Implement dashboard UI"]}
      />

      <ReportCard
        name="Mike Chen"
        status={{ label: "Missing", bgColor: colors.red, textColor: colors.white }}
        hours="4h Worked"
        date="Aug 17, 2023"
      />
    </Scrollable>
  );
};

export default ReportsTab;

const styles = StyleSheet.create({
  container: {
    paddingVertical: hp(2),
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
    marginLeft: wp(2),
  },
  dot: {
    height: wp(1.5),
    width: wp(1.5),
    backgroundColor: colors.gray,
    borderRadius: wp(2),
  },
});
