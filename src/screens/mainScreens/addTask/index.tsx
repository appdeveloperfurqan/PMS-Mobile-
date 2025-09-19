import React, { useEffect, useMemo, useState } from "react";
import { View } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useForm, SubmitHandler } from "react-hook-form";
import AppWrapper from "@/core/AppWrapper";
import globalStyles from "@/styles/globalStyles";
import TabHeader from "@/components/TabHeader";
import { AppButton, FormField, Scrollable } from "@/core";
import { taskValidation } from "@/utilities/validationSchemas";
import { prioritiesData, taskPriorities } from "@/utilities/dummyData";
import { useGetAllUsersQuery } from "@/services/apis/userSlice";
import { useAllProjectsQuery } from "@/services/apis/projectsSlice";
import { useAddTaskMutation, useTaskDetailQuery, useUpdateTaskMutation } from "@/services/apis/taskSlice";
import { showToast, toastTypes } from "@/utilities/toastConfig";
import { convertSubtasksArrayNameToTitle, formateApiDate } from "@/utilities/helperFunctions";
import { styles } from "./styles";
import { CreateTaskPayload, DropDownItem, Member, TaskFormValues } from "@/navigation/types";
import { screenNames } from "@/navigation/screenNames";

const AddTask: React.FC = () => {
  const navigation = useNavigation<any>()
  const route = useRoute()
  const { taskId }: any = route?.params || {}
  const [assigneePage, setAssigneePage] = useState(1)
  const [assigneeTotalPages, setAssigneeTotalPages] = useState(1)
  const [assignees, setAssignees] = useState<Member[]>([]);

  const [projectPage, setProjectPage] = useState(1)
  const [projectTotalPages, setProjectTotalPages] = useState(1)
  const [projects, setProjects] = useState<[]>([])

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TaskFormValues>({

  });

  // Api calls
  const [addTask, { isLoading }] = useAddTaskMutation()

  const [updateTask, { isLoading: updatingTask }] = useUpdateTaskMutation()

  const { data: taskData, isLoading: taskLoading } = useTaskDetailQuery(taskId ?? "", { skip: !taskId });

  const { data: usersRes, isFetching: loadingAssignees } = useGetAllUsersQuery(
    { page: assigneePage, limit: 10 },
    { refetchOnMountOrArgChange: true }
  )

  const { data: projectsRes, isFetching: loadingProjects } = useAllProjectsQuery(
    { page: projectPage, limit: 10 },
    { refetchOnMountOrArgChange: true }
  )

  // Formated projects and assignee
  const assigneeList = useMemo(
    () => assignees.map((m: DropDownItem) => ({ _id: m._id, name: m.name })),
    [assignees]
  )

  const projectList = useMemo(
    () => projects.map((p: DropDownItem) => ({ _id: p._id, name: p.name })),
    [projects]
  )

  const onSubmit: SubmitHandler<TaskFormValues> = async (formData) => {
    try {
      const payload = {
        title: formData.title,
        description: formData.description,
        projectId: String(formData.project?._id ?? formData.project?.id ?? ""),
        assignee: String(formData.assignee?._id ?? formData.assignee?.id ?? ""),
        priority: formData.priority?.value ?? "low",
        dueDate: formateApiDate(formData.dueDate),
        subtasks: convertSubtasksArrayNameToTitle(formData.subtasks),
      };

      if (taskId) {
        await updateTask({ id: taskId, data: payload }).unwrap();
        showToast("Task updated successfully!", "Success", toastTypes.success);
        navigation.navigate(screenNames.TASK_MANAGEMENT);

      } else {
        await addTask(payload).unwrap();
        showToast("Task created successfully!", "Success", toastTypes.success);
        navigation.goBack();
      }

    } catch (err) {
      console.error("Failed to submit task:", err);
      showToast("Failed to submit task", "Error", toastTypes.error);
    }
  }

  // To Display/filter Assignee and projects
  useEffect(() => {
    if (!usersRes?.data) return
    const filtered = usersRes.data.filter((m: Member) => m.role !== "pm" && m.role !== "client")

    setAssigneeTotalPages(usersRes.pagination?.totalPages || 1)
    setAssignees(prev => assigneePage === 1 ? filtered : [...prev, ...filtered])
  }, [usersRes, assigneePage])

  useEffect(() => {
    if (!projectsRes?.data) return

    setProjectTotalPages(projectsRes.pagination?.totalPages || 1)
    setProjects(prev => projectPage === 1 ? projectsRes.data : [...prev, ...projectsRes.data])
  }, [projectsRes, projectPage])

  useEffect(() => {
    if (!taskData) return; // no data, skip

    const defaultData = taskData?.data
    reset({
      title: defaultData.title ?? "",
      description: defaultData.description ?? "",
      project: defaultData.projectId ?? null,
      assignee: defaultData.assignee ?? null,
      priority: defaultData.priority
        ? taskPriorities.find(p => p.value === defaultData.priority) ?? null
        : null,
      estimatedHours: defaultData.estimatedTime?.toString() ?? "",
      dueDate: defaultData.dueDate || null,
      subtasks: defaultData.subtasks?.map(s => ({ name: s.title })) ?? [],
    });
  }, [taskData, reset]);


  return (
    <AppWrapper>
      <View style={globalStyles.container}>
        <TabHeader notification={false} backButton title="Add Task" />

        <Scrollable hasInput>
          <View style={styles.form}>
            <View style={[globalStyles.flexRowGap, { alignItems: "flex-start" }]}>
              <FormField
                type="textInput"
                control={control}
                name="title"
                label="Title"
                placeholder="Task title"
                rules={taskValidation.title}
                error={errors?.title?.message}
                style={{ width: "48.5%" }}
              />
              <FormField
                dropDownData={projectList}
                type="dropdown"
                control={control}
                name="project"
                label="Project"
                placeholder="Select Project"
                page={projectPage}
                totalPages={projectTotalPages}
                loading={loadingProjects}
                onLoadMore={() => setProjectPage(prev => prev + 1)}
                rules={taskValidation.project}
                error={errors.project?.message}
                wrapperStyle={{ width: "48.5%" }}
              />
            </View>

            <FormField
              type="textInput"
              control={control}
              name="description"
              label="Description"
              placeholder="Description"
              multiline
              rules={taskValidation.description}
              error={errors.description?.message}
            />

            <View style={[globalStyles.flexRowGap, { alignItems: "flex-start" }]}>
              <FormField
                type="dropdown"
                control={control}
                name="priority"
                label="Priority"
                dropDownData={taskPriorities}
                placeholder="Priority"
                rules={taskValidation.priority}
                error={errors.priority?.message}
                wrapperStyle={{ width: "48.5%" }}
              />
              <FormField
                dropDownData={assigneeList}
                type="dropdown"
                control={control}
                name="assignee"
                label="Assignee"
                placeholder="Assignee"
                page={assigneePage}
                totalPages={assigneeTotalPages}
                loading={loadingAssignees}
                onLoadMore={() => setAssigneePage(prev => prev + 1)}
                rules={taskValidation.assignee}
                error={errors.assignee?.message}
                wrapperStyle={{ width: "48.5%" }}
              />
            </View>

            <View style={[globalStyles.flexRowGap, { alignItems: "flex-start" }]}>
              <FormField
                type="textInput"
                control={control}
                name="estimatedHours"
                label="Estimated Hours"
                placeholder="Estimated hours"
                rules={taskValidation.estimatedHours}
                error={errors.estimatedHours?.message}
                style={{ width: "48.5%" }}
              />
              <FormField
                type="datePicker"
                control={control}
                name="dueDate"
                label="Due Date"
                placeholder="Select date"
                rules={taskValidation.dueDate}
                error={errors.dueDate?.message}
                wrapperStyle={{ width: "48.5%" }}
              />
            </View>

            <FormField
              control={control}
              name="subtasks"
              type="fieldArray"
              label="Subtasks"
              placeholder="Subtask name"
            />
          </View>

          <View style={styles.footer}>
            <AppButton
              onPress={handleSubmit(onSubmit)}
              text="Create Chat"
              isLoading={isLoading || updatingTask || taskLoading}
              style={styles.button}
            />
          </View>
        </Scrollable>
      </View>
    </AppWrapper>
  )
}

export default AddTask