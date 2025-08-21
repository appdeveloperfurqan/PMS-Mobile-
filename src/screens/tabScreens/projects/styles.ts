import { colors, hp, wp } from "@/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  filterContainer: {
    marginTop: hp(1),
    marginBottom: hp(3.5),
    gap: wp(2),
  },
  filterButton: {
    paddingHorizontal: wp(4),
    height: hp(3.6),
    borderRadius: hp(2),
    alignItems: "center",
    justifyContent: "center",
  },
  filterButtonActive: {
    backgroundColor: colors.primary,
  },
  filterButtonInactive: {
    backgroundColor: colors.grayBg,
    borderWidth: 1,
    borderColor: colors.borderGray,
  },
});