import React, { useEffect, useMemo, useRef, useState } from "react";
import { View } from "react-native";
import { useNavigation, NavigationProp, useRoute } from "@react-navigation/native";
import { useForm } from "react-hook-form";
import { colors, hp } from "@/theme";
import globalStyles from "@/styles/globalStyles";
import AppWrapper from "@/core/AppWrapper";
import { AppButton, AppText, FormField, Pressable, RbSheetComponet, Scrollable } from "@/core";
import { Variant } from "@/core/AppText";
import TabHeader from "@/components/TabHeader";
import VectorIcons, { iconLibName } from "@/theme/vectorIcon";
import { useAddReportMutation, useUpdateReportMutation } from "@/services/apis/reportApi";
import AddActivitiesSheet from "@/components/bottomSheets/AddActivitiesSheet";
import ActivityCard from "@/components/ActivityCard";
import { addReportValues, ApiErrorResponse, DrawerParamList, FormReportValues, ReportActivity, ReportPayload, RootStackParamList } from "@/navigation/types";
import { reportType } from "@/utilities/dummyData";
import { usePaginatedProjects } from "@/hooks/usePaginatedProjects";
import { showToast, toastTypes } from "@/utilities/toastConfig";
import { styles } from "./styles";
import { screenNames } from "@/navigation/screenNames";
import { useSelector } from "react-redux";


const AddReport: React.FC = () => {
  const { userInfo } = useSelector((state: any) => state.auth)

  const navigation = useNavigation<NavigationProp<any>>();
  const route = useRoute()

  const activitySheetRef = useRef<any>(null)
  const [activities, setActivities] = useState<FormReportValues[]>([])

  const { report }: any = route?.params || {}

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
    reset
  } = useForm<addReportValues>({
    defaultValues: {
      title: "",
      type: null,
      project: null,
      reportDate: "",
      description: "",
      blockers: "",
      achievements: [],
      nextDayPlan: "",
      tags: [],
    },
  });

  const [addReport, { isLoading: reportLoading }] = useAddReportMutation()

  const [updateReport, { isLoading: updatingReport }] = useUpdateReportMutation()

  const onSubmit = async (values: addReportValues) => {

    const formattedActivities: ReportActivity[] = activities.map(act => ({
      type: act.activityType?.value ?? null,
      description: act.description,
      taskId: act.relatedTask?._id?.toString() ?? "",
      taskTitle: act.relatedTask?.name ?? null,
      timeSpent: Number(act?.timeSpent) || 0,
      notes: act.notes,
    }))

    const payload: ReportPayload = {
      // userId: userInfo?.id,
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
      if (report?.id) {
        await updateReport({ id: report?.id, data: payload }).unwrap()
        showToast("Report updated successfully", "Success", toastTypes.success)
      } else {
        await addReport(payload).unwrap()
        showToast("Report submitted successfully", "Success", toastTypes.success)

      }
      navigation.navigate(screenNames.DRAWER_NAVIGATION, {
        screen: screenNames.REPORTS,
      });
    } catch (error) {
      const err = error as ApiErrorResponse
      console.error("Failed to submit report:", error)
      showToast(err.data.error ?? err.data.message, 'Error', toastTypes.error)

    }
  }

  const totalActivityHours = useMemo(() => {
    return activities?.reduce(
      (sum, act) => sum + (Number(act?.timeSpent) || 0),
      0
    )
  }, [activities])

  const handleAddActivity = (activity: FormReportValues) => {
    setActivities(prev => [...prev, activity])
    activitySheetRef.current?.close()
  }

  useEffect(() => {
    if (report) {
      reset({
        title: report.title || "",
        type: report.type
          ? reportType.find(p => p.value === report.type) ?? null
          : null,
        project: report.projectId
          ? { _id: report.projectId, name: report.projectName }
          : null,
        reportDate: report.reportDate ? new Date(report.reportDate) : "",
        description: report.description || "",
        blockers: report.blockers || "",
        nextDayPlan: report.nextDayPlan || "",
        achievements: report.achievements?.map((a: string) => ({ name: a })) || [],
        tags: report.tags?.map((t: string) => ({ name: t })) || [],
      })

      setActivities(
        report.activities?.map((a: any) => ({
          activityType: a.type ? { label: a.type, value: a.type } : null,
          description: a.description,
          relatedTask: a.taskId ? { _id: a.taskId, name: a.taskTitle } : null,
          timeSpent: a.timeSpent,
          notes: a.notes,
        })) || []
      )
    }
  }, [report, reset])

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
              <View style={globalStyles.flexRowGap}>
                <View style={globalStyles.flexRowGap}>
                  <AppText variant={Variant.smallCaption}>Total Hours: {totalActivityHours}</AppText>
                  <Pressable style={styles.addButton} onPress={() => activitySheetRef.current.open()}>
                    <VectorIcons name={iconLibName.Ionicons} size={hp(3)} color={colors.white} iconName="add" />
                    <AppText color={colors.white} variant={Variant.body}>Add Activity</AppText>
                  </Pressable>
                </View>
              </View>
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
              text={`${report ? 'Update' : 'Submit'} Report`}
              isLoading={updatingReport || reportLoading}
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