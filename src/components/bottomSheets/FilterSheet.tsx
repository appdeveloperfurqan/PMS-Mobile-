import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import DropDownField from "@/core/DropDownField";
import { AppButton, AppText } from "@/core";
import globalStyles from "@/styles/globalStyles";
import { hp } from "@/theme";
import { prioritiesData, projectStatus } from "@/utilities/dummyData";
import { Variant } from "@/core/AppText";

type FilterSheetProps = {
  initialRole?: string;
  initialStatus?: string;
  roleOptions?: string[];
  statusOptions?: string[];
  onApply?: (filters: { role: string; status: string }) => void;
  onReset?: () => void;
  label?: string;
};

const FilterSheet: React.FC<FilterSheetProps> = ({
  initialRole = "",
  initialStatus = "",
  roleOptions = ["Admin", "Member", "Client"],
  statusOptions = ["Active", "Inactive", "Pending"],
  label = "Filter",
  onApply,
  onReset,
}) => {
  const [role, setRole] = useState(initialRole);
  const [status, setStatus] = useState(initialStatus);

  const handleApply = () => onApply?.({ role, status });

  const handleReset = () => {
    setRole("");
    setStatus("");
    onReset?.();
  };

  return (
    <View style={styles.container}>
      <AppText
        variant={Variant.bodyLargeRegular}
        style={[globalStyles.label, { alignItems: 'center', textAlign: 'center' }]}
      >
        {label}
      </AppText>
      <DropDownField
        value={status}
        label="Projects"
        data={prioritiesData}
        onChange={setStatus}
        height={hp(31)}
      />
      <DropDownField
        value={role}
        label="Status"
        data={projectStatus}
        onChange={setRole}
        height={hp(36)}
      />
      <DropDownField
        value={status}
        label="Priotiy"
        data={prioritiesData}
        onChange={setStatus}
        height={hp(31)}
      />

      <View style={[globalStyles.flexRowGap, styles.buttonRow]}>
        <AppButton
          secondary
          style={styles.button}
          text="Reset"
          onPress={handleReset}
        />
        <AppButton
          style={styles.button}
          text="Apply"
          onPress={handleApply}
        />
      </View>
    </View>
  );
};

export default FilterSheet;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  buttonRow: {
    marginTop: hp(1),
  },
  button: {
    width: "49%",
    height: hp(5.5),
  },
});
