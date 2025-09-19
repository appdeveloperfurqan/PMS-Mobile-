import React, { useState } from "react"
import { View, StyleSheet } from "react-native"
import DropDownField from "@/core/DropDownField"
import { AppButton, AppText } from "@/core"
import globalStyles from "@/styles/globalStyles"
import { hp } from "@/theme"
import { Variant } from "@/core/AppText"
import { DropDownItem } from "@/navigation/types"

type FilterField = {
  key: string;
  label: string;
  data: any[];
  height?: number;
}

type FilterSheetProps = {
  data: FilterField[];
  initialValues?: Record<string, string>;
  label?: string;
  onApply?: (filters: Record<string, string>) => void;
  onReset?: () => void;
  isTask?: boolean;
  projects?: DropDownItem[];
  projectPage?: number
  projectTotalPages?: number
  loadingProjects?: boolean
  onLoadMoreProjects?: () => void
}

const FilterSheet: React.FC<FilterSheetProps> = ({
  data,
  initialValues = {},
  label = "Filter",
  onApply,
  onReset,
  isTask,
  projects = [],
  projectPage,
  projectTotalPages,
  loadingProjects,
  onLoadMoreProjects
}) => {
  const [filters, setFilters] = useState<Record<string, string>>(initialValues)

  const handleChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const handleApply = () => onApply?.(filters)

  const handleReset = () => {
    setFilters({})
    onReset?.()
  }

  return (
    <View style={styles.container}>
      <AppText
        variant={Variant.bodyLargeRegular}
        style={[globalStyles.label, { textAlign: "center" }]}
      >
        {label}
      </AppText>

      {data.map((field) => (
        <DropDownField
          key={field.key}
          value={filters[field.key] || ""}
          label={field.label}
          data={field.data}
          onChange={(value) => handleChange(field.key, value)}
          height={field.height ?? hp(31)}
        />
      ))}

      {isTask && projects.length > 0 && (
        <DropDownField
          value={filters.projectId || ""}
          label="Project"
          data={projects}
          onChange={(value) => handleChange("projectId", value)}
          height={hp(31)}
          page={projectPage}
          totalPages={projectTotalPages}
          loading={loadingProjects}
          onLoadMore={onLoadMoreProjects}
        />
      )}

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
  )
}

export default FilterSheet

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
})