import React from "react";
import { Image, View, StyleSheet } from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { useForm, SubmitHandler } from "react-hook-form";

import { colors, hp, wp } from "@/theme";
import AppWrapper from "@/core/AppWrapper";
import globalStyles from "@/styles/globalStyles";
import TabHeader from "@/components/TabHeader";
import { AppButton, AppText, FormField, Pressable, Scrollable } from "@/core";
import { Variant } from "@/core/AppText";
import TagCard from "@/components/projectDetails/TagCard";
import { screenNames } from "@/navigation/screenNames";
import { CrossGray, UploadFile } from "@/assets/svg";
import images from "@/assets/images";
import { styles as localStyles, styles } from "./styles";
import UploadFileSection from "@/components/UploadFileSection";

interface FormValues {
  projectName: string;
  platform: string;
  description: string;
  backendTechnology: string;
  status: string;
  priority: string;
  hasBlockers: boolean;
  RnDProject: boolean;
  aiModuleAttached: boolean;
  requirements: string;
}

type RootStackParamList = {
  AddProject: undefined;
  ProjectDetailScreen: { id: string };
};

const AddProject: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      projectName: "",
      platform: "",
      description: "",
      backendTechnology: "",
      status: "",
      priority: "",
      hasBlockers: false,
      RnDProject: false,
      aiModuleAttached: false,
      requirements: "",
    },
  });

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    console.log("Form Submitted:", data);
    // navigation.navigate("ProjectDetailScreen", { id: "123" });
  };

  return (
    <AppWrapper color={colors.grayBg} statusBarColor={colors.grayBg}>
      <View style={globalStyles.container}>
        <TabHeader notification={false} backButton title="Add Project" />

        <Scrollable hasInput>
          <View style={localStyles.form}>
            {/* Project Name */}
            <FormField
              type="textInput"
              control={control}
              name="projectName"
              label="Project Name"
              placeholder="Project Name"
              rules={{ required: "Project name is required" }}
              error={errors.projectName?.message}
            />

            {/* Platform */}
            <FormField
              type="dropdown"
              control={control}
              name="platform"
              label="Platform"
              rules={{ required: "Please select a platform" }}
              error={errors.platform?.message}
            />

            {/* Description */}
            <FormField
              type="textInput"
              control={control}
              name="description"
              label="Description"
              placeholder="Detailed project description"
              multiline
              rules={{
                required: "Description is required",
                minLength: {
                  value: 5,
                  message: "Description must be at least 5 characters",
                },
              }}
              error={errors.description?.message}
            />

            {/* Backend Technology */}
            <FormField
              type="dropdown"
              control={control}
              name="backendTechnology"
              label="Backend Technology"
              rules={{ required: "Please select backend technology" }}
              error={errors.backendTechnology?.message}
            />

            {/* Status */}
            <FormField
              type="dropdown"
              control={control}
              name="status"
              label="Status"
              rules={{ required: "Please select status" }}
              error={errors.status?.message}
            />

            {/* Priority */}
            <FormField
              type="dropdown"
              control={control}
              name="priority"
              label="Priority"
              rules={{ required: "Please select priority" }}
              error={errors.priority?.message}
            />

            {/* Toggles */}
            <FormField
              type="toggle"
              control={control}
              name="hasBlockers"
              label="Has Blockers"
            />
            <FormField
              type="toggle"
              control={control}
              name="RnDProject"
              label="R&D Project"
            />
            <FormField
              type="toggle"
              control={control}
              name="aiModuleAttached"
              label="AI Module Attached"
            />

            {/* Members */}
            <AppText variant={Variant.bodyMedium} style={globalStyles.label}>
              Add Members
            </AppText>
            <Pressable
              onPress={() => navigation.navigate(screenNames.ADD_MEMBER)}
              style={[globalStyles.inputWrapper, globalStyles.rowJustify]}
            >
              <AppText color={colors.black_3}>Select Members</AppText>
              <TagCard
                style={styles.tagCard}
                textColor={colors.primary}
                label="Select Members"
                borderColor={colors.primary}
                bgColor={colors.lightBlue}
              />
            </Pressable>

            {/* Requirements */}
            <FormField
              type="textInput"
              control={control}
              name="requirements"
              label="Requirements & Notes"
              placeholder="Detailed project description"
              multiline
              error={errors.requirements?.message}
              style={{ marginTop: hp(2) }}
            />


            <UploadFileSection

            />
          </View>

          {/* Footer */}
          <View style={localStyles.footer}>
            <AppButton
              onPress={handleSubmit(onSubmit)}
              text="Create Chat"
              style={localStyles.button}
            />
          </View>
        </Scrollable>
      </View>
    </AppWrapper>
  );
};

export default AddProject;
