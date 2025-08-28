import { StyleSheet } from "react-native";
import { colors, hp } from "@/theme";

export const styles = StyleSheet.create({
  sectionContainer: {
    marginBottom: hp(2),
  },
  sectionTitle: {
    marginTop: hp(1),
  },
  sectionDescription: {
    marginTop: hp(1),
  },
  featureRow: {
    alignItems: "center",
    marginTop: hp(0.4),
  },
  bulletPoint: {
    height: hp(0.7),
    width: hp(0.7),
    backgroundColor: colors.textGray,
    borderRadius: hp(0.5),
  },
});
