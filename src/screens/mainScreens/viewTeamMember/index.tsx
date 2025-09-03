import React from "react";
import { View, Image } from "react-native";
import { useNavigation, NavigationProp, useRoute } from "@react-navigation/native";

import { colors, hp } from "@/theme";
import globalStyles from "@/styles/globalStyles";
import { styles } from "./styles";

import AppWrapper from "@/core/AppWrapper";
import { AppText, Scrollable } from "@/core";
import { Variant } from "@/core/AppText";
import TabHeader from "@/components/TabHeader";
import images from "@/assets/images";
import TagCard from "@/components/projectDetails/TagCard";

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

  const handleEdit = () => console.log("Edit Pressed");
  const handleDelete = () => console.log("Delete Pressed");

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

        <Scrollable hasInput>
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
              <InfoRow label="Join Date" value={item?.joinDate} />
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
        </Scrollable>
      </View>
    </AppWrapper>
  );
};

export default ViewTeamMember;
