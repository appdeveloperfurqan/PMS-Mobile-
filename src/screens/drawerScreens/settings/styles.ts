import { StyleSheet } from "react-native";
import { hp, wp } from "@/theme";

export const styles = StyleSheet.create({
  profileSection: {
    alignItems: "center",
    justifyContent: "center",
    gap: hp(1.5),
    marginVertical: hp(1),
  },
  profileImage: {
    height: hp(11),
    width: hp(11),
    borderRadius: hp(5.5),
  },
  sectionTitle: {
    marginVertical: hp(1.5),
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: hp(1.2),
  },
});
