import React, { useState } from "react"
import { View } from "react-native"
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native"
import { colors, hp, wp } from "@/theme"
import AppWrapper from "@/core/AppWrapper"
import globalStyles from "@/styles/globalStyles"
import VectorIcons, { iconLibName } from "@/theme/vectorIcon"
import { AppText, If, Pressable } from "@/core"
import { Variant } from "@/core/AppText";
import {
  CalendarGray, CheckGray, CheckGreen, ClockGray,
  DelBlack, DelIcon, EditBlack, SprintIcon, UserGray
} from "@/assets/svg"
import TagCard from "@/components/projectDetails/TagCard"
import InfoRow from "@/components/InfoRow"
import ProgressBar from "@/components/ProgressBar"
import { useDeleteTaskMutation, useTaskDetailQuery } from "@/services/apis/taskSlice"
import { screenNames } from "@/navigation/screenNames"
import CustomeLoader from "@/core/CustomeLoader"
import { Subtask } from "@/navigation/types"
import LogoutModal from "@/components/LogoutModal"
import { showToast, toastTypes } from "@/utilities/toastConfig"
import { styles } from "./styles"

type RootStackParamList = {
  PROJECT_DETAILS: { task: { _id: string;[key: string]: any } }
  ADD_TASK: { taskId: string }
}

type TaskDetailRouteProp = RouteProp<RootStackParamList, 'PROJECT_DETAILS'>

const TaskDetail: React.FC = () => {
  const navigation = useNavigation<any>()
  const route = useRoute<TaskDetailRouteProp>()
  const { task } = route.params

  const [showDelModal, setShowDelModal] = useState(false)

  const skip = !task?._id
  const { data: taskData, isLoading } = useTaskDetailQuery(task._id, {
    skip,
    refetchOnMountOrArgChange: true
  })

  const [deleteTask, { isLoading: isDeleting }] = useDeleteTaskMutation()

  const taskInfo = taskData?.data

  const handleDeleteTask = async () => {
    if (!task?._id) return

    try {
      await deleteTask(task._id).unwrap()
      setShowDelModal(false)
      showToast('Task deleted successfully.', 'Success', toastTypes.success)
      navigation.goBack()
    } catch (err) {
      console.error('Failed to delete task', err)
      showToast('Failed to delete task', 'Error', toastTypes.error)
    }
  }

  return (
    <AppWrapper>
      <View style={globalStyles.container}>

        <View style={styles.header}>
          <View style={globalStyles.flexRowGap}>
            <Pressable onPress={() => navigation.goBack()}>
              <VectorIcons
                name={iconLibName.Ionicons}
                iconName="chevron-back"
                size={wp(6)}
                color={colors.gray}
              />
            </Pressable>
            <AppText color={colors.black} variant={Variant.regularFontSemiBold}>
              Task Details
            </AppText>
          </View>
          <View style={globalStyles.flexRowGap}>
            <Pressable onPress={() => navigation.navigate(screenNames.ADD_TASK, { taskId: task?._id })}>
              <EditBlack height={20} width={20} />
            </Pressable>
            <Pressable onPress={() => setShowDelModal(true)}>
              <DelBlack height={20} width={20} />
            </Pressable>
          </View>
        </View>

        <If condition={isLoading}
          elseComp={<View>
            {/* Title */}
            <AppText
              variant={Variant.regularFontSemiBold}
              style={styles.taskTitle}
              color={colors.black}
            >
              {taskInfo?.title}
            </AppText>

            {/* Tags */}
            <View style={globalStyles.flexRowGap}>
              {taskInfo?.priority && (
                <TagCard
                  label={taskInfo.priority}
                  bgColor={taskInfo.priority === "high" ? colors.lightRed : colors.lightBlue}
                  textColor={taskInfo.priority === "high" ? colors.red : colors.blue}
                />
              )}
              {taskInfo?.category && (
                <TagCard
                  label={taskInfo.category}
                  bgColor={colors.lightBlue}
                  textColor={colors.blue}
                />
              )}
            </View>

            <AppText color={colors.textGray} variant={Variant.body}>
              {taskInfo?.description}
            </AppText>

            {taskInfo?.projectId?.name && (
              <View style={styles.descriptionRow}>
                <CheckGray height={wp(4)} width={wp(4)} />
                <AppText variant={Variant.caption}>{taskInfo.projectId.name}</AppText>
              </View>
            )}

            <View style={{ gap: wp(3), marginVertical: hp(1) }}>
              <InfoRow icon={UserGray} label={taskInfo?.assignee?.name || "Unassigned"} />
              <InfoRow icon={CalendarGray} label={new Date(taskInfo?.dueDate || "").toLocaleDateString()} />
              <InfoRow icon={ClockGray} label={`${taskInfo?.timeTracked}h / ${taskInfo?.estimatedTime}h`} />
              <InfoRow icon={SprintIcon} label={taskInfo?.category || "-"} />
            </View>

            {/* Progress */}
            <ProgressBar progress={taskInfo?.progress || 0} />

            {/* Subtasks */}
            <View style={{ gap: wp(2), marginTop: hp(2) }}>
              {taskInfo?.subtasks?.map((subtask: Subtask, index: number) => (
                <View key={subtask._id || index} style={globalStyles.flexRowGap}>
                  {index === 0 ? (
                    <CheckGreen height={wp(4)} width={wp(4)} />
                  ) : (
                    <CheckGray height={wp(4)} width={wp(4)} />
                  )}
                  <AppText
                    color={index === 0 ? colors.green : colors.black}
                    variant={Variant.caption}
                  >
                    {subtask.title}
                  </AppText>
                </View>
              ))}
            </View>
          </View>
          }>
          <CustomeLoader />
        </If>

      </View>

      <LogoutModal
        label='Are You sure?'
        description='This action cannot be undone. This will permanently delete the task and remove it from the database.'
        isVisible={showDelModal}
        onClose={() => setShowDelModal(false)}
        buttonText='Delete'
        onPress={() => handleDeleteTask()}
        isLoading={isDeleting}
        Icon={<DelIcon height={wp(7)} width={wp(7)} />}
      />

    </AppWrapper>
  )
}

export default TaskDetail