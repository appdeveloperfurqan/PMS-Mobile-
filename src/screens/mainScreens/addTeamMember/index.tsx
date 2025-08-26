import React, { useState } from "react";
import { View, TouchableOpacity } from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { useForm, SubmitHandler } from "react-hook-form";

import { colors, hp } from "@/theme";
import globalStyles from "@/styles/globalStyles";
import { styles } from "./styles";
import { screenNames } from "@/navigation/screenNames";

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
import { EditIcon, User } from "@/assets/svg";

interface FormValues {
  prfileImage: { path: string } | null;
  fullName: string;
  email: string;
  confirmPassword: string;
  phoneNumber: string;
  joinDate: string;
  bioNotes: string;
  role: string;
  department: string;
  positionTitle: string;
  experienceLevel: string;
  yearsOfExperience: string;
  reportingManager: string;
  techStack: string[];
}

type RootStackParamList = {
  AddProject: undefined;
  ProjectDetailScreen: { id: string };
};

const AddTeamMember: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [customSkill, setCustomSkill] = useState("");

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      prfileImage: null,
      fullName: "",
      email: "",
      confirmPassword: "",
      phoneNumber: "",
      joinDate: "",
      bioNotes: "",
      role: "",
      department: "",
      positionTitle: "",
      experienceLevel: "",
      yearsOfExperience: "",
      reportingManager: "",
      techStack: [],
    },
  });

  const techStack = watch("techStack");

  const handleAddSkill = () => {
    if (customSkill.trim() && !techStack.includes(customSkill.trim())) {
      setValue("techStack", [...techStack, customSkill.trim()]);
      setCustomSkill("");
    }
  };

  const handleRemoveSkill = (skill: string) => {
    setValue(
      "techStack",
      techStack.filter((s) => s !== skill)
    );
  };

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    console.log("Form Submitted:", data);
    navigation.navigate("ProjectDetailScreen", { id: "123" });
  };

  return (
    <AppWrapper color={colors.grayBg} statusBarColor={colors.grayBg}>
      <View style={globalStyles.container}>
        <TabHeader notification={false} backButton title="Add Team Member" />
        <Scrollable hasInput>
          <AppText variant={Variant.regularFontSemiBold}>
            Personal Information
          </AppText>
          <AppText color={colors.textGray} variant={Variant.body}>
            Basic employee details
          </AppText>


          <View style={styles.form}>
            <FormField
              type="profileImage"
              control={control}
              name="profileImage"
              label="Profile Picture*"
              rules={{ required: "Profile Picture is required" }}
              error={errors.fullName?.message}
            />
            <FormField
              type="textInput"
              control={control}
              name="fullName"
              label="Full Name*"
              placeholder="Enter full name"
              rules={{ required: "Full Name is required" }}
              error={errors.fullName?.message}
            />
            <FormField
              type="textInput"
              control={control}
              name="email"
              label="Email Address*"
              placeholder="Enter email"
              rules={{
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+\.\S+$/,
                  message: "Invalid email format",
                },
              }}
              error={errors.email?.message}
            />
            <FormField
              type="textInput"
              control={control}
              name="confirmPassword"
              label="Confirm Password*"
              placeholder="Confirm password"
              rules={{ required: "Confirm Password is required" }}
              error={errors.confirmPassword?.message}
            />
            <FormField
              type="phone"
              control={control}
              name="phoneNumber"
              label="Phone Number*"
              placeholder="Enter phone"
              rules={{
                required: "Phone number is required",
                pattern: {
                  value: /^[0-9]{10,15}$/,
                  message: "Enter valid phone number",
                },
              }}
              error={errors.phoneNumber?.message}
            />
            <FormField
              type="datePicker"
              control={control}
              name="joinDate"
              label="Join Date*"
              placeholder="Select join date"
              rules={{ required: "Join Date is required" }}
              error={errors.joinDate?.message}
            />
            <FormField
              type="textInput"
              control={control}
              name="bioNotes"
              label="Bio / Notes"
              placeholder="Notes"
              multiline
            />
          </View>

          <AppText style={{ marginTop: hp(1) }} variant={Variant.regularFontSemiBold}>
            Professional Information
          </AppText>
          <AppText
            style={{ marginBottom: hp(1) }}
            color={colors.textGray}
            variant={Variant.body}
          >
            Role and work-related details
          </AppText>

          <FormField
            type="textInput"
            control={control}
            name="role"
            label="Role*"
            placeholder="Enter role"
            rules={{ required: "Role is required" }}
            error={errors.role?.message}
          />
          <FormField
            type="textInput"
            control={control}
            name="department"
            label="Department"
            placeholder="Enter department"
          />
          <FormField
            type="textInput"
            control={control}
            name="positionTitle"
            label="Position Title"
            placeholder="Enter position"
          />
          <FormField
            type="dropdown"
            control={control}
            name="experienceLevel"
            label="Experience Level*"
            placeholder="Select level"
            rules={{ required: "Experience Level is required" }}
            error={errors.experienceLevel?.message}
          />
          <FormField
            type="textInput"
            control={control}
            name="yearsOfExperience"
            label="Years of Experience"
            placeholder="Enter years"
          />
          <FormField
            type="dropdown"
            control={control}
            name="reportingManager"
            label="Reporting Manager"
            placeholder="Select manager"
          />

          <FormField
            type="dropdown"
            control={control}
            name="techStack"
            label="Tech Stack & Skills"
            placeholder="Select Tech Stack"
            multiple
          />

          <View style={globalStyles.rowJustify}>
            <AppInputField
              placeholder="Custom Skill"
              value={customSkill}
              onChangeText={setCustomSkill}
              style={{ width: "82%", marginBottom: 0 }}
            />
            <TouchableOpacity
              onPress={handleAddSkill}
              style={styles.addButton}
            >
              <VectorIcons
                name={iconLibName.Ionicons}
                size={hp(3)}
                color={colors.white}
                iconName="add"
              />
            </TouchableOpacity>
          </View>

          <View style={[globalStyles.flexRowWrap, { marginTop: hp(1) }]}>
            {techStack.map((skill, idx) => (
              <View
                key={idx}
                style={[
                  globalStyles.flexRowGap,
                  styles.skillTag,
                ]}
              >
                <AppText variant={Variant.caption}>{skill}</AppText>
                <Pressable onPress={() => handleRemoveSkill(skill)}>
                  <VectorIcons
                    name={iconLibName.Ionicons}
                    size={hp(2)}
                    color={colors.gray}
                    iconName="close"
                  />
                </Pressable>
              </View>
            ))}
          </View>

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

export default AddTeamMember;
