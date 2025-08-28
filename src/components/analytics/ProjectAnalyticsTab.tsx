import React from "react";
import { View, StyleSheet } from "react-native";
import { PieChart } from "react-native-gifted-charts";
import { colors, hp, wp } from "@/theme";
import globalStyles from "@/styles/globalStyles";
import { AppText, Scrollable } from "@/core";
import { Variant } from "@/core/AppText";
import { BrainIcon } from "@/assets/svg";

const ProjectAnalyticsTab: React.FC = () => {
  const clientsData = [
    { name: "Web Development", amount: "09" },
    { name: "Mobile Apps", amount: "16" },
    { name: "E-commerce", amount: "25" },
    { name: "Enterprise", amount: "09" },
  ];

  const pieData = [
    { label: "Completed", value: 39, color: colors.primary },
    { label: "In Progress", value: 20, color: colors.green },
    { label: "Blocked", value: 25, color: "#79D2DE" },
    { label: "Rejected", value: 16, color: colors.red },
  ];

  return (
    <Scrollable containerStyle={{ flexGrow: 1 }}>
      {/* Project Alerts Card */}
      <View style={[globalStyles.cardContainer, styles.alertCard]}>
        <View style={globalStyles.rowJustify}>
          <View style={globalStyles.flexRowGap}>
            <BrainIcon height={wp(5)} width={wp(5)} />
            <AppText variant={Variant.bodySemiBold}>Project Alerts</AppText>
          </View>
          <View style={[globalStyles.cardContainer, styles.confidenceBox]}>
            <AppText variant={Variant.captionMedium}>87% confidence</AppText>
          </View>
        </View>
        <AppText style={styles.alertText} variant={Variant.body}>
          Revenue increased by 22% in Q2. Mobile projects showing highest growth
          rate.
        </AppText>
      </View>

      {/* Pie Chart Section */}
      <View style={[globalStyles.cardContainer, styles.chartContainer]}>
        <PieChart data={pieData} />

        {/* Legend */}
        {pieData.map((item, index) => (
          <View key={index} style={styles.legendRow}>
            <View style={globalStyles.flexRowGap}>
              <View style={[styles.legendDot, { backgroundColor: item.color }]} />
              <AppText>{item.label}</AppText>
            </View>
            <AppText>{item.value}%</AppText>
          </View>
        ))}
      </View>

      {/* Top Clients */}
      <View style={[globalStyles.cardContainer, styles.clientsCard]}>
        <AppText variant={Variant.subTitle}>Project Categories</AppText>
        {clientsData.map((client, index) => (
          <View key={index} style={globalStyles.rowJustify}>
            <AppText variant={Variant.caption}>{client.name}</AppText>
            <AppText variant={Variant.captionMedium}>{client.amount}</AppText>
          </View>
        ))}
      </View>
    </Scrollable>
  );
};

export default ProjectAnalyticsTab;

const styles = StyleSheet.create({
  alertCard: {
    backgroundColor: "#F0FDF4",
    marginTop: hp(2),
    borderColor: "#BBF7D0",
  },
  confidenceBox: {
    padding: wp(1),
    paddingHorizontal: wp(3),
  },
  alertText: {
    textAlign: "center",
    marginTop: hp(1),
  },
  chartContainer: {
    alignItems: "center",
    marginVertical: hp(1),
  },
  legendRow: {
    ...globalStyles.rowJustify,
    paddingBottom: hp(1),
    borderBottomWidth: 1,
    borderBottomColor: colors.borderGray,
    width: wp(70),
    marginTop: hp(1),
  },
  legendDot: {
    height: hp(2.5),
    width: wp(1.5),
    borderRadius: wp(1),
  },
  clientsCard: {
    marginTop: hp(1),
  },
});
