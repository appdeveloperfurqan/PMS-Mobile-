import React from "react";
import { View, StyleSheet } from "react-native";
import { AppText } from "@/core";
import { colors, hp } from "@/theme";
import globalStyles from "@/styles/globalStyles";
import { Variant } from "@/core/AppText";

interface ProgressBarProps {
  progress: string | number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => {
  return (
    <>
      <View style={[globalStyles.rowJustify, styles.summaryRow]}>
        <AppText variant={Variant.caption}>Overall Progress</AppText>
        <AppText color={colors.black} variant={Variant.caption}>
          {progress}%
        </AppText>
      </View>
      <View style={globalStyles.progressBg}>
        <View style={[globalStyles.progressFill, { width: `${65}%` }]} />
      </View>
    </>
  );
};

export default ProgressBar;

const styles = StyleSheet.create({
  summaryRow: {
    width: "100%",
    marginTop: hp(0.2),
  },
});
