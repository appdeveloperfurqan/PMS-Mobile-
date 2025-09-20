import React, { useState } from "react"
import { View, StyleSheet } from "react-native"
import DropDownField from "@/core/DropDownField"
import { AppButton, AppText } from "@/core"
import globalStyles from "@/styles/globalStyles"
import { hp } from "@/theme"
import { Variant } from "@/core/AppText"
import { FilterSheetProps } from "@/navigation/types"
import { usePaginatedProjects } from "@/hooks/usePaginatedProjects"


const FilterSheet: React.FC<FilterSheetProps> = ({
  data,
  initialValues = {},
  label = "Filter",
  onApply,
  onReset,
  isTask,
  isReport,
}) => {
  const shouldFetchProjects = isTask || isReport
  
  const {
    page,
    setPage,
    totalPages,
    projectList,
    isLoading,
  } = usePaginatedProjects(shouldFetchProjects)

  const [filters, setFilters] = useState<Record<string, string>>(initialValues)

  const handleChange = (key: string, value: any) => {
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

      {(isTask || isReport) && (
        <DropDownField
          value={filters.projectId || ""}
          label="Project"
          data={projectList}
          onChange={(value) => handleChange("projectId", value)}
          height={hp(31)}
          page={page}
          totalPages={totalPages}
          loading={isLoading}
          onLoadMore={() => setPage((prev) => prev + 1)}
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