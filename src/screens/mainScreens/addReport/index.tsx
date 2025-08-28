import React from "react";
import { View } from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { useForm, SubmitHandler, Controller, useFieldArray } from "react-hook-form";

import { colors, hp, wp } from "@/theme";
import globalStyles from "@/styles/globalStyles";
import { styles } from "./styles";

import AppWrapper from "@/core/AppWrapper";
import {
  AppButton,
  AppInputField,
  AppText,
  FormField,
  Pressable,
  Scrollable,
} from "@/core";
import { Variant } from "@/core/AppText";
import TabHeader from "@/components/TabHeader";
import VectorIcons, { iconLibName } from "@/theme/vectorIcon";
import { DelBlack, DelIcon, TagIcon } from "@/assets/svg";
import TagCard from "@/components/projectDetails/TagCard";

interface FormValues {
  title: string;
  type: string;
  project: string;
  reportDate: string;
  description: string;
  blockers: string;
  reportingManager: string;
  achievements: { name: string }[];
  nextDayPlan: string;
  tags: { name: string }[];
}

type RootStackParamList = {
  ProjectDetailScreen: { id: string };
};

const AddReport: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      title: "",
      type: "",
      project: "",
      reportDate: "",
      description: "",
      blockers: "",
      reportingManager: "",
      achievements: [],
      nextDayPlan: "",
      tags: [],
    },
  });

  // separate arrays
  const {
    fields: achievementFields,
    append: appendAchievement,
    remove: removeAchievement,
  } = useFieldArray({
    control,
    name: "achievements",
  });

  const {
    fields: tagFields,
    append: appendTag,
    remove: removeTag,
  } = useFieldArray({
    control,
    name: "tags",
  });

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    console.log("Form Submitted:", data);
    navigation.navigate("ProjectDetailScreen", { id: "123" });
  };

  return (
    <AppWrapper color={colors.grayBg} statusBarColor={colors.grayBg}>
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
              type="dropdown"
              control={control}
              name="type"
              label="Type"
              placeholder="Select type"
              rules={{ required: "Type is required" }}
              error={errors.type?.message}
            />
            <FormField
              type="dropdown"
              control={control}
              name="project"
              label="Project"
              placeholder="Select project"
              rules={{ required: "Project is required" }}
              error={errors.project?.message}
            />
            <FormField
              type="dropdown"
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

            {/* Activities example card (replace with field array later if dynamic) */}
            <View style={globalStyles.rowJustify}>
              <AppText variant={Variant.regularFontSemiBold}>Activities</AppText>
              <View style={globalStyles.flexRowGap}> <AppText color={colors.textGray} variant={Variant.body}> Total: 5 hrs </AppText>
                <Pressable onPress={() => { }} style={styles.addButton} >
                  <VectorIcons name={iconLibName.Ionicons} size={hp(3)} color={colors.white} iconName="add" />
                  <AppText color={colors.white} variant={Variant.body}> Add Activity </AppText>
                </Pressable>
              </View>
            </View>
            <View style={globalStyles.cardContainer}>
              <View style={globalStyles.rowJustify}>
                <View style={globalStyles.flexRowGap}>
                  <TagCard
                    style={{ marginBottom: 0 }}
                    label="Bug Fix"
                    bgColor={colors.offwhite1}
                    textColor={colors.black}
                  />
                  <AppText color={colors.textGray} variant={Variant.smallCaption}>
                    2h
                  </AppText>
                </View>
                <Pressable>
                  <DelBlack height={wp(5)} width={wp(5)} />
                </Pressable>
              </View>
              <AppText color={colors.black} variant={Variant.body}>
                Description here...
              </AppText>
              <AppText color={colors.textGray} variant={Variant.body}>
                Notes optional...
              </AppText>
            </View>

            {/* Blockers */}
            <FormField
              type="textInput"
              control={control}
              name="blockers"
              label="Blockers"
              placeholder="Any blockers or issues?"
              multiline
              error={errors.blockers?.message}
            />

            {/* Manager */}
            <FormField
              type="dropdown"
              control={control}
              name="reportingManager"
              label="Reporting Manager"
              placeholder="Select manager"
              error={errors.reportingManager?.message}
            />

            {/* Achievements */}
            <FormField
              control={control}
              name="achievements"
              type="fieldArray"
              label="Achievements"
              placeholder="Achievement"
              rules={{ required: "Achievement is required" }}
            />

            {/* Next Day Plan */}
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
              style={styles.button}
            />
          </View>
        </Scrollable>
      </View>
    </AppWrapper>
  );
};

export default AddReport;