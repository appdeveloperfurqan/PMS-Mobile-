import React, { useRef, useState } from "react";
import { View } from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { useForm, SubmitHandler } from "react-hook-form";
import { colors, hp, wp } from "@/theme";
import globalStyles from "@/styles/globalStyles";
import AppWrapper from "@/core/AppWrapper";
import { AppButton, AppText, FormField, Pressable, RbSheetComponet, Scrollable } from "@/core";
import { Variant } from "@/core/AppText";
import TabHeader from "@/components/TabHeader";
import VectorIcons, { iconLibName } from "@/theme/vectorIcon";
import { useAddReportMutation } from "@/services/apis/reportApi";
import AddActivitiesSheet from "@/components/bottomSheets/AddActivitiesSheet";
import ActivityCard from "@/components/ActivityCard";
import { addReportValues, ApiErrorResponse, FormReportValues, ReportActivity, ReportPayload } from "@/navigation/types";
import { reportType } from "@/utilities/dummyData";
import { usePaginatedProjects } from "@/hooks/usePaginatedProjects";
import { showToast, toastTypes } from "@/utilities/toastConfig";
import { styles } from "./styles";

type RootStackParamList = {
  ProjectDetailScreen: { id: string };
}

const AddReport: React.FC = () => {
  const activitySheetRef = useRef<any>(null)
  const [activities, setActivities] = useState<FormReportValues[]>([])

  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  const {
    page,
    setPage,
    totalPages,
    projectList,
    isLoading,
  } = usePaginatedProjects()

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<addReportValues>({
    defaultValues: {
      title: "",
      type: "",
      project: "",
      reportDate: "",
      description: "",
      blockers: "",
      achievements: [],
      nextDayPlan: "",
      tags: [],
    },
  });

  const [addReport, { isLoading: reportLoading }] = useAddReportMutation()

  const onSubmit: SubmitHandler<addReportValues> = async (values) => {

    const formattedActivities: ReportActivity[] = activities.map(act => ({
      type: act.activityType?.value ?? null,
      description: act.description,
      taskId: act.relatedTask?._id?.toString() ?? "",
      taskTitle: act.relatedTask?.name ?? null,
      timeSpent: Number(act?.timeSpent) || 0,
      notes: act.notes,
    }))

    const payload: ReportPayload = {
      title: values.title,
      type: values.type?.value ?? null,
      projectId: values.project?._id ?? null,
      projectName: values.project?.name ?? null,
      reportDate: values.reportDate,
      description: values.description,
      blockers: values.blockers,
      nextDayPlan: values.nextDayPlan,
      totalHours: formattedActivities.reduce((sum, a) => sum + a.timeSpent, 0),
      achievements: values.achievements.map(a => a.name),
      tags: values.tags.map(t => t.name),
      activities: formattedActivities,
    }

    try {
      await addReport(payload).unwrap()
      showToast('Report submitted successfully', 'Success', toastTypes.success)
      navigation.goBack()
    } catch (error) {
      const err = error as ApiErrorResponse
      console.error("Failed to submit report:", error)
      showToast(err.data.error ?? err.data.message, 'Error', toastTypes.error)

    }
  }

  const handleAddActivity = (activity: FormReportValues) => {
    setActivities(prev => [...prev, activity])
    activitySheetRef.current?.close()
  }

  return (
    <AppWrapper>
      <View style={globalStyles.container}>
        <TabHeader notification={false} backButton title="Add Report" />

        <Scrollable hasInput>
          <AppText variant={Variant.regularFontSemiBold}>Report Details</AppText>
          <AppText color={colors.textGray} variant={Variant.body}>
            Fill in the report information below
          </AppText>

          <View style={styles.form}>
            <FormField
              type="textInput"
              control={control}
              name="title"
              label="Title *"
              placeholder="Enter title"
              rules={{ required: "Title is required" }}
              error={errors.title?.message}
            />

            <FormField
              dropDownData={reportType}
              type="dropdown"
              control={control}
              name="type"
              label="Type"
              placeholder="Select type"
              rules={{ required: "Type is required" }}
              error={errors.type?.message}
            />

            <FormField
              dropDownData={projectList}
              type="dropdown"
              name="project"
              control={control}
              rules={{ required: "Project is required" }}
              label="Project"
              placeholder="Select Project"
              page={page}
              totalPages={totalPages}
              loading={isLoading}
              onLoadMore={() => {
                if (page < totalPages) setPage(prev => prev + 1)
              }}
              error={errors.project?.message} />

            <FormField
              type="datePicker"
              control={control}
              name="reportDate"
              label="Report Date"
              placeholder="Select date"
              rules={{ required: "Report Date is required" }}
              error={errors.reportDate?.message}
            />

            <FormField
              type="textInput"
              control={control}
              name="description"
              label="Description"
              placeholder="Enter description"
              multiline
              error={errors.description?.message}
            />

            <View style={globalStyles.rowJustify}>
              <AppText variant={Variant.regularFontSemiBold}>Activities</AppText>
              <Pressable style={styles.addButton} onPress={() => activitySheetRef.current.open()}>
                <View style={globalStyles.flexRowGap}>
                  <VectorIcons name={iconLibName.Ionicons} size={hp(3)} color={colors.white} iconName="add" />
                  <AppText color={colors.white} variant={Variant.body}>Add Activity</AppText>
                </View>
              </Pressable>
            </View>

            {activities.map((act: FormReportValues, idx: number) => (
              <ActivityCard
                key={idx}
                activity={act}
                onDelete={() =>
                  setActivities((prev: FormReportValues[]) =>
                    prev.filter((_, i) => i !== idx)
                  )
                }
              />
            ))}

            <FormField
              type="textInput"
              control={control}
              name="blockers"
              label="Blockers"
              placeholder="Any blockers or issues?"
              multiline
              error={errors.blockers?.message}
            />

            <FormField
              control={control}
              name="achievements"
              type="fieldArray"
              label="Achievements"
              placeholder="Achievement"
              rules={{ required: "Achievement is required" }}
            />

            <FormField
              type="textInput"
              control={control}
              name="nextDayPlan"
              label="Next Day Plan"
              placeholder="What do you plan to work on next..."
              multiline
              error={errors.nextDayPlan?.message}
              style={{ marginTop: hp(2) }}
            />


            <FormField
              control={control}
              name="tags"
              type="fieldArray"
              label="Tags"
              placeholder="Tag name"
              rules={{ required: "Tag name is required" }}
            />
          </View>

          {/* Submit */}
          <View style={styles.footer}>
            <AppButton
              onPress={handleSubmit(onSubmit)}
              text="Submit Report"
              isLoading={reportLoading}
              style={styles.button}
            />
          </View>
        </Scrollable>
      </View>


      <RbSheetComponet ref={activitySheetRef} height={hp(80)}>
        <AddActivitiesSheet onAddActivity={handleAddActivity} />
      </RbSheetComponet>

    </AppWrapper>
  )
}

export default AddReport