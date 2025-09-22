import React, { useState } from "react";
import { View } from "react-native";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { colors, wp, hp } from "@/theme";
import AppWrapper from "@/core/AppWrapper";
import globalStyles from "@/styles/globalStyles";
import VectorIcons, { iconLibName } from "@/theme/vectorIcon";
import { AppText, If, Pressable } from "@/core";
import { Variant } from "@/core/AppText";
import {
  CalendarGray,
  CheckGray,
  CheckGreen,
  ClockGray,
  CrossIcon,
  DelBlack,
  DelIcon,
  EditBlack,
  PauseIcon,
  SprintIcon,
  TagIcon,
  UserGray,
} from "@/assets/svg";
import TagCard from "@/components/projectDetails/TagCard";
import InfoRow from "@/components/InfoRow";
import { useDeleteReportMutation, useReportDetailQuery } from "@/services/apis/reportApi";
import { showToast, toastTypes } from "@/utilities/toastConfig";
import { screenNames } from "@/navigation/screenNames";
import LogoutModal from "@/components/LogoutModal";
import CustomeLoader from "@/core/CustomeLoader";
import { styles } from "./styles";

type RootStackParamList = {
  REPORT_DETAIL: { report: { _id: string;[key: string]: any } }
  ADD_REPORT: { report: string }
}

type TaskDetailRouteProp = RouteProp<RootStackParamList, 'REPORT_DETAIL'>

const ReportDetail: React.FC = () => {
  const navigation = useNavigation<any>()
  const route = useRoute<TaskDetailRouteProp>()
  const { report } = route?.params || {}

  const [showDelModal, setShowDelModal] = useState(false)

  const skip = !report?.id
  const { data: reportData, isLoading } = useReportDetailQuery(report.id, {
    skip,
    refetchOnMountOrArgChange: true
  })

  const [deleteTask, { isLoading: isDeleting }] = useDeleteReportMutation()

  const reportInfo = reportData?.data

  const handleDeleteReport = async () => {
    if (!report?.id) return

    try {
      await deleteTask(report.id).unwrap()
      setShowDelModal(false)
      showToast('Report deleted successfully.', 'Success', toastTypes.success)
      navigation.goBack()
    } catch (err) {
      console.error('Failed to delete task', err)
      showToast('Failed to delete task', 'Error', toastTypes.error)
    }
  }

  return (
    <AppWrapper>
      <View style={globalStyles.container}>
        {/* Header */}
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
              Report Details
            </AppText>
          </View>
          <View style={globalStyles.flexRowGap}>
            <Pressable
              onPress={() =>
                navigation.navigate(screenNames.ADD_REPORT, { report: reportInfo })
              }
            >
              <EditBlack height={20} width={20} />
            </Pressable>
            <Pressable onPress={() => setShowDelModal(true)}>
              <DelBlack height={20} width={20} />
            </Pressable>
          </View>
        </View>

        <If condition={isLoading}
          elseComp={
            <View>
              {/* Report Title */}
              <AppText
                variant={Variant.regularFontSemiBold}
                style={styles.taskTitle}
                color={colors.black}
              >
                {reportInfo?.title}
              </AppText>

              {/* Tags for type + status */}
              <View style={globalStyles.flexRowGap}>
                <TagCard
                  label={reportInfo?.type || "N/A"}
                  bgColor={colors.lightBlue}
                  textColor={colors.blue}
                />
                <TagCard
                  label={reportInfo?.status || "N/A"}
                  bgColor={colors.lightRed}
                  textColor={colors.red}
                />
              </View>

              {/* Description */}
              <AppText color={colors.textGray} variant={Variant.body}>
                {reportInfo?.description}
              </AppText>

              {/* Project Info */}
              <View style={styles.descriptionRow}>
                <CheckGray height={wp(4)} width={wp(4)} />
                <AppText variant={Variant.caption}>{reportInfo?.projectName}</AppText>
              </View>

              {/* Info Section */}
              <View style={styles.infoSection}>
                <InfoRow icon={UserGray} label={reportInfo?.userName || "N/A"} />
                <InfoRow
                  icon={CalendarGray}
                  label={reportInfo?.reportDate ? new Date(reportInfo.reportDate).toDateString() : "N/A"}
                />
                <InfoRow icon={ClockGray} label={`${reportInfo?.totalHours ?? 0}h`} />
                {/* <InfoRow icon={SprintIcon} label={reportInfo?.userRole || "N/A"} /> */}
              </View>

              <View style={globalStyles.divider} />

              {/* Activities */}
              <AppText style={styles.sectionTitle} color={colors.black} variant={Variant.bodyMedium}>
                Activities ({reportInfo?.activities?.length ?? 0})
              </AppText>
              <View style={globalStyles.flexRowWrap}>
                {reportInfo?.activities?.map((activity: any) => (
                  <TagCard
                    key={activity._id}
                    label={activity.taskTitle}
                    bgColor={colors.grayE7}
                    textColor={colors.black}
                  />
                ))}
              </View>

              {/* Tags */}
              <AppText style={styles.sectionTitle} color={colors.black} variant={Variant.bodyMedium}>
                Tags
              </AppText>
              <View style={globalStyles.flexRowWrap}>
                <View style={styles.tagIconWrapper}>
                  <TagIcon height={wp(5)} width={wp(5)} />
                </View>
                {reportInfo?.tags?.map((tag: any) => (
                  <TagCard
                    key={tag}
                    label={tag}
                    textColor={colors.black}
                    borderColor={colors.borderGray}
                  />
                ))}
              </View>

              <View style={styles.statusContainer}>
                <View style={styles.statusOnHold}>
                  <PauseIcon height={wp(4)} width={wp(4)} />
                  <AppText color={colors.black} variant={Variant.caption}>
                    On Hold
                  </AppText>
                </View>
                <View style={styles.statusComplete}>
                  <CheckGreen height={wp(4)} width={wp(4)} />
                  <AppText color={colors.green} variant={Variant.caption}>
                    Complete
                  </AppText>
                </View>
                <View style={styles.statusReject}>
                  <CrossIcon height={wp(4)} width={wp(4)} />
                  <AppText color={colors.red} variant={Variant.caption}>
                    Reject
                  </AppText>
                </View>
              </View>

            </View>
          }>
          <CustomeLoader />
        </If>

      </View>

      {/* Delete Modal */}
      <LogoutModal
        label="Are You sure?"
        description="This action cannot be undone. This will permanently delete the report and remove it from the database."
        isVisible={showDelModal}
        onClose={() => setShowDelModal(false)}
        buttonText="Delete"
        onPress={() => handleDeleteReport()}
        isLoading={isDeleting}
        Icon={<DelIcon height={wp(7)} width={wp(7)} />}
      />
    </AppWrapper>
  );
};

export default ReportDetail;
