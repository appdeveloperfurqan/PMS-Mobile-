import { colors, hp, wp } from "@/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 8,
  },
  taskTitle: {
    marginTop: hp(1.5),
    marginBottom: hp(1),
  },
  descriptionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: wp(2),
    marginVertical: hp(1),
  },
  infoSection: {
    gap: wp(3),
    marginVertical: hp(1),
  },
  sectionTitle: {
    marginVertical: hp(1),
  },
  tagIconWrapper: {
    marginRight: wp(2),
  },
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: hp(2),
    gap: wp(2),
  },
  statusOnHold: {
    height: hp(5),
    width: wp(29),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: wp(2),
    borderWidth: 1,
    borderColor: colors.borderGray,
    borderRadius: wp(2),
  },
  statusComplete: {
    height: hp(5),
    width: wp(29),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: wp(2),
    borderWidth: 1,
    borderColor: colors.green,
    borderRadius: wp(2),
    backgroundColor: colors.lightGreen,
  },
  statusReject: {
    height: hp(5),
    width: wp(29),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: wp(2),
    borderWidth: 1,
    borderColor: colors.borderGray,
    borderRadius: wp(2),
    backgroundColor: colors.lightRed,
  },
});
