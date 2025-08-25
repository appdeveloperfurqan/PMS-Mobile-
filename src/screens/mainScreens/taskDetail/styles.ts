import { hp, wp } from "@/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 8,
  },
  taskTitle: {
    marginTop: 10,
    marginBottom: 5,
  },
  descriptionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: wp(2),
    marginVertical: hp(0.5),
  },
});
