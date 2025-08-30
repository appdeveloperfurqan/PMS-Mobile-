import React from "react";
import { View } from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { colors, hp } from "@/theme";
import AppWrapper from "@/core/AppWrapper";
import globalStyles from "@/styles/globalStyles";
import TabHeader from "@/components/TabHeader";
import { AppButton, AppText, FormField, Pressable, Scrollable } from "@/core";
import { styles } from "./styles";
import { useForm, SubmitHandler } from "react-hook-form";
import { Variant } from "@/core/AppText";
import TagCard from "@/components/projectDetails/TagCard";
import { screenNames } from "@/navigation/screenNames";

// ✅ Define form values properly
interface FormValues {
  project: string;
  chatType: string;
  chatName: string;
  description: string;
}

// If you have typed navigation params, replace "any" with your type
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
      project: "",
      chatType: "",
      chatName: "",
      description: "",
    },
  });

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    console.log("Form Submitted:", data);

    // Example navigation (customize to your flow)
    // navigation.navigate("ProjectDetailScreen", { id: "123" });
  };

  return (
    <AppWrapper color={colors.grayBg} statusBarColor={colors.grayBg}>
      <View style={globalStyles.container}>
        <TabHeader notification={false} backButton title="Add Project" />
        <Scrollable hasInput>
          {/* Inputs */}
          <View style={styles.form}>
            <FormField
              type="textInput"
              control={control}
              name="projectName"
              label="Project name"
              placeholder="Project name"
              rules={{ required: "Project name is required" }}
              error={errors.chatName?.message}
            />
            <FormField
              type="dropdown"
              control={control}
              name="platform"
              label="Platform"
              rules={{ required: "Please select a platform" }}
              error={errors.chatType?.message}
            />
            <FormField
              type="textInput"
              control={control}
              name="description"
              label="Description"
              placeholder="Detailed project discription"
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
            <FormField
              type="dropdown"
              control={control}
              name="backendTechnology"
              label="Backend Technology"
              rules={{ required: "Please select Backend Technology" }}
              error={errors.chatType?.message}
            />
            <FormField
              type="dropdown"
              control={control}
              name="status"
              label="Status"
              rules={{ required: "Please select Status" }}
              error={errors.chatType?.message}
            />
            <FormField
              type="dropdown"
              control={control}
              name="priority"
              label="Priority"
              rules={{ required: "Please select Priority" }}
              error={errors.chatType?.message}
            />
            <FormField
              type="toggle"
              control={control}
              name="hasBlockers"
              label="Has Blockers"
              error={errors.chatType?.message}
            />
            <FormField
              type="toggle"
              control={control}
              name="R&DProject"
              label="R&D Project"
              error={errors.chatType?.message}
            />
            <FormField
              type="toggle"
              control={control}
              name="aiModuleAttached"
              label="AI Module Attached"
              error={errors.chatType?.message}
            />
<View>
  
</View>
            <AppText variant={Variant.bodyMedium} style={globalStyles.label}> Add Members</AppText>
            <Pressable onPress={() => navigation.navigate(screenNames.ADD_MEMBER)} style={[globalStyles.inputWrapper, globalStyles.rowJustify]}>
              <AppText color={colors.black_3}>
                Select Members
              </AppText>
              <TagCard
                style={{ marginBottom: 0 }}
                textColor={colors.primary}
                label="Select Members"
                borderColor={colors.primary}
                bgColor={colors.lightBlue}
              />
            </Pressable>
            <FormField
              type="textInput"
              control={control}
              name="requirements"
              label="Requirements & Notes"
              placeholder="Detailed project discription"
              multiline
              error={errors.description?.message}
            />
          </View>
          {/* Footer Button */}
          <View style={styles.footer}>
            <AppButton
              onPress={handleSubmit(onSubmit)}
              text="Create Chat"
              style={styles.button}
            />
          </View>
        </Scrollable>
      </View>
    </AppWrapper>
  );
};

export default AddProject;

