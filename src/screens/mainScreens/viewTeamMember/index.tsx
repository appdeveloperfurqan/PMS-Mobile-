import React, { useState } from "react";
import { View, Image } from "react-native";
import { useNavigation, NavigationProp, useRoute } from "@react-navigation/native";

import { colors, hp, wp } from "@/theme";
import globalStyles from "@/styles/globalStyles";
import { styles } from "./styles";

import AppWrapper from "@/core/AppWrapper";
import { AppText, Scrollable } from "@/core";
import { Variant } from "@/core/AppText";
import TabHeader from "@/components/TabHeader";
import images from "@/assets/images";
import TagCard from "@/components/projectDetails/TagCard";
import { useDeleteUserMutation } from "@/services/apis/userSlice";
import LogoutModal from "@/components/LogoutModal";
import { DelIcon } from "@/assets/svg";
import { screenNames } from "@/navigation/screenNames";
import moment from "moment";

type RootStackParamList = {
  ProjectDetailScreen: { id: string };
};

const InfoRow = ({ label, value }: { label: string; value?: string }) => (
  <View>
    <AppText variant={Variant.captionMedium} color={colors.black}>
      {label}
    </AppText>
    <AppText variant={Variant.caption} color={colors.textGray}>
      {value || "-"}
    </AppText>
  </View>
);

const ViewTeamMember: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const { item } = useRoute<any>().params;
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteUser, { isLoading: isDeleting }] = useDeleteUserMutation();
  const handleEdit = () => navigation.navigate(screenNames.EDIT_TEAM_MEMBER, { item });
  const handleDelete = () => setShowDeleteModal(true);

  const handleDeleteUser = async () => {
    try {
      const response = await deleteUser({ userId: item?.id }).unwrap();
      if (response?.success) {
        setShowDeleteModal(false)
        setTimeout(() => {
          navigation.goBack()
        }, 400);
      };
    } catch (error) {
      console.error("Failed to delete user:", error);
    }
  };
  return (
    <AppWrapper color={colors.grayBg} statusBarColor={colors.grayBg}>
      <View style={globalStyles.container}>
        <TabHeader
          notification={false}
          backButton
          title="View Team Member"
          editIcon
          delIcon
          onEditPress={handleEdit}
          onDeletePress={handleDelete}
        />


        {/* Header Section */}
        <View style={styles.rowBetween}>
          <View style={styles.row}>
            <Image source={item?.avatar ? { uri: item?.avatar } : images.profilePlaceholder} style={styles.image} />
            <View style={styles.textContainer}>
              <AppText color={colors.black} variant={Variant.body}>
                {item?.name}
              </AppText>
              <AppText variant={Variant.caption} color={colors.textGray}>
                {item?.role}
              </AppText>
            </View>
          </View>
          <TagCard
            label={item?.status}
            bgColor={colors.bgGreen}
            textColor={colors.green}
          />
        </View>

        {/* Personal Info */}
        <View style={globalStyles.cardContainer}>
          <AppText variant={Variant.bodyMedium} color={colors.black}>
            Personal Information
          </AppText>
          <View style={[globalStyles.rowJustify, { marginTop: hp(1.5) }]}>
            <InfoRow label="Email Address" value={item?.email} />
            <InfoRow label="Phone Number" value={item?.phone} />
          </View>
        </View>

        {/* Professional Info */}
        <View style={globalStyles.cardContainer}>
          <AppText variant={Variant.bodyMedium} color={colors.black}>
            Professional Information
          </AppText>

          <View style={[globalStyles.rowJustify, { marginTop: hp(1.5) }]}>
            <InfoRow label="Department" value={item?.department} />
            <InfoRow label="Experience Level" value={item?.experienceLevel} />
          </View>

          <View style={[globalStyles.rowJustify, { marginTop: hp(1.5) }]}>
            <InfoRow label="Years of Experience" value={item?.experience} />
            <InfoRow label="Join Date" value={moment(item?.joinDate).format("MMM D, YYYY")} />
          </View>

          <View style={{ marginTop: hp(1.5) }}>
            <AppText variant={Variant.captionMedium} color={colors.black}>
              Tech Stack & Expertise
            </AppText>
            <View style={[globalStyles.flexRowGap, { marginTop: hp(0.8) }]}>
              {item?.techStack?.length ? (
                item.techStack.map((tech: string, index: number) => (
                  <TagCard
                    key={index}
                    label={tech}
                    borderColor={colors.borderGray}
                    textColor={colors.black}
                  />
                ))
              ) : (
                <AppText variant={Variant.caption} color={colors.textGray}>
                  -
                </AppText>
              )}
            </View>
          </View>

          <View style={{ marginTop: hp(1.5) }}>
            <AppText variant={Variant.captionMedium} color={colors.black}>
              Bio & Background
            </AppText>
            <AppText variant={Variant.caption} color={colors.textGray}>
              {item?.bio || "-"}
            </AppText>
          </View>
        </View>

      </View>
      <LogoutModal
        isVisible={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        Icon={<DelIcon height={wp(6)} width={wp(6)} />}
        label="Delete Team Member"
        description={`This action cannot be undone. This will permanently delete ${item?.name}’s account and their data from the system.`}
        buttonText={isDeleting ? "Deleting..." : "Delete"}
        onPress={handleDeleteUser}
      />
    </AppWrapper>
  );
};

export default ViewTeamMember;
