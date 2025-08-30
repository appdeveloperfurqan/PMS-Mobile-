import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import DropDownField from "@/core/DropDownField";
import { AppButton, AppText } from "@/core";
import globalStyles from "@/styles/globalStyles";
import { hp } from "@/theme";
import { prioritiesData, projectStatus } from "@/utilities/dummyData";
import { Variant } from "@/core/AppText";

type FilterSheetProps = {
  initialPriority?: string;
  initialStatus?: string;
  roleOptions?: string[];
  statusOptions?: string[];
  onApply?: (filters: { priority: string; status: string }) => void;
  onReset?: () => void;
  label?: string;
  projectsDropdown?: boolean
};

const FilterSheet: React.FC<FilterSheetProps> = ({
  initialPriority = "",
  initialStatus = "",
  label = "Filter",
  onApply,
  onReset,
  projectsDropdown
}) => {
  const [priority, setPriority] = useState(initialPriority);
  const [status, setStatus] = useState(initialStatus);

  const handleApply = () => onApply?.({ priority, status });

  const handleReset = () => {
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
      {projectsDropdown && <DropDownField
        value={status}
        label="Projects"
        data={prioritiesData}
        onChange={setStatus}
        height={hp(31)}
      />}
      <DropDownField
        value={status}
        label="Status"
        data={projectStatus}
        onChange={setStatus}
        height={hp(36)}
      />
      <DropDownField
        value={priority}
        label="Priotiy"
        data={prioritiesData}
        onChange={setPriority}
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
