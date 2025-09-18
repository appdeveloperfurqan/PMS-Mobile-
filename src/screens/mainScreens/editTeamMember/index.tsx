import React, { useEffect, useState } from "react";
import { View, TouchableOpacity } from "react-native";
import { useNavigation, NavigationProp, useRoute } from "@react-navigation/native";
import { useForm, SubmitHandler } from "react-hook-form";
import moment from "moment";
import { useSelector } from "react-redux";

import { colors, hp } from "@/theme";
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
import {
  departmentsData,
  experienceLevelsData,
  rolesData,
  techStacksData,
} from "@/utilities/dummyData";
import {
  useCreateUserMutation,
  useGetAllManagersQuery,
  useUpdateUserMutation,
} from "@/services/apis/userSlice";
import { generatePresignedPutUrl, uploadFileToS3WithPut } from "@/utilities/helperFunctions";
import { showToast, toastTypes } from "@/utilities/toastConfig";
import { screenNames } from "@/navigation/screenNames";

// ✅ API → Form data
const transformApiDataToForm = (item: any, managersData: any[]) => {
  if (!item) return undefined;

  const tecStacks = item?.techStack?.map((skill: string, i: number) => ({
    _id: i,
    name: skill,
    value: skill,
  }));

  const reportManager = managersData?.find(
    (manager) => manager?._id === item?.reportManager
  );

  return {
    avatar: item?.avatar ? { path: item.avatar } : null,
    name: item?.name ?? "",
    email: item?.email ?? "",
    phone: item?.phone ?? "",
    joinDate: item?.joinDate ?? "",
    bio: item?.bio ?? "",
    role: rolesData?.find((role) => role?.value === item?.role) ?? null,
    department:
      departmentsData?.find((dep) => dep?.value === item?.department) ?? null,
    position: item?.position ?? "",
    experienceLevel:
      experienceLevelsData?.find((exp) => exp?.value === item?.experienceLevel) ??
      null,
    experience: item?.experience ?? "",
    reportManager,
    techStack: tecStacks ?? [],
    status: "Active",
    isActive: true,
  };
};

// ✅ Form data → API payload (only dirty fields)
const transformFormToApiData = async (
  data: Partial<TeamFormValues>,
  token: string,
  id: string
) => {
  const payload: any = { userId: id };

  // Handle avatar if changed
  if (data?.avatar) {
    const imageData = data.avatar?.filename
      ? {
        fileName: data.avatar.filename,
        fileType: data.avatar.mime,
        fileSize: data.avatar.size,
      }
      : null;
    const { uploadUrl, fileUrl } = await generatePresignedPutUrl(imageData, token);
    await uploadFileToS3WithPut(uploadUrl, data.avatar.path);
    payload.avatar = fileUrl;
  }

  // Handle techStack
  if (data?.techStack) {
    payload.techStack = data.techStack.map((item: any) => item?.name);
  }

  // Handle mapped fields
  if (data?.role) payload.role = data.role.value;
  if (data?.reportManager) payload.reportManager = data.reportManager._id;
  if (data?.experienceLevel)
    payload.experienceLevel = data.experienceLevel.value;
  if (data?.department) payload.department = data.department.value;
  if (data?.joinDate)
    payload.joinDate = moment(data.joinDate).format("YYYY-MM-DD");

  // Primitive fields
  [
    "name",
    "email",
    "phone",
    "bio",
    "position",
    "experience",
    "status",
    "isActive",
  ].forEach((field) => {
    if (data[field as keyof TeamFormValues] !== undefined) {
      payload[field] = data[field as keyof TeamFormValues];
    }
  });

  return payload;
};

type RootStackParamList = {
  AddProject: undefined;
  ProjectDetailScreen: { id: string };
};

export interface TeamFormValues {
  avatar: { path: string } | null;
  name: string;
  email: string;
  phone: string;
  joinDate: string;
  bio: string;
  role: any;
  department: any;
  position: string;
  experienceLevel: any;
  experience: string;
  reportManager: any;
  techStack: { _id: number; name: string; value: string }[];
  status: string;
  isActive: boolean;
}

const EditTeamMember: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const { params } = useRoute<any>();
  const item = params?.item;
  const [isLoading, setIsLoading] = useState(false);
  const [customSkill, setCustomSkill] = useState("");
  const [calcualtedLength, setCalcualtedLength] = useState(hp(22));
  const { data: managersResponse } = useGetAllManagersQuery();
  const [updateUser, { isLoading: updateUserLoading }] = useUpdateUserMutation();
  const managersData =
    managersResponse?.data?.map((item: any) => ({
      _id: item?.id,
      name: item?.name,
      value: item?.name,
    })) ?? [];

  const token = useSelector((state: any) => state.auth.token);

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isDirty, dirtyFields },
  } = useForm<TeamFormValues>({
    defaultValues: transformApiDataToForm(item, managersData),
  });

  useEffect(() => {
    if (item && managersData?.length) {
      reset(transformApiDataToForm(item, managersData));
      setCalcualtedLength(managersData?.length * hp(2) + hp(20));
    }
  }, [managersResponse]);

  const techStack = watch("techStack");

  // ✅ Add custom skill
  const handleAddSkill = () => {
    if (
      customSkill.trim() &&
      !techStack.some((item) => item.value === customSkill.trim())
    ) {
      const newSkill = {
        _id: Date.now(),
        name: customSkill.trim(),
        value: customSkill.trim(),
      };
      setValue("techStack", [...techStack, newSkill], { shouldDirty: true });
      setCustomSkill("");
    }
  };

  // ✅ Remove skill
  const handleRemoveSkill = (skillToRemove: any) => {
    setValue(
      "techStack",
      techStack.filter((skill) => skill.value !== skillToRemove.value),
      { shouldDirty: true }
    );
  };

  // ✅ Submit
  const onSubmit: SubmitHandler<TeamFormValues> = async (data) => {
    try {
      if (!isDirty) {
        showToast("No changes detected", "Info", toastTypes.info);
        return;
      }
      setIsLoading(true);
      // Pick only dirty fields
      const changedData: Partial<TeamFormValues> = {};
      Object.keys(dirtyFields).forEach((key) => {
        (changedData as any)[key] = (data as any)[key];
      });

      const dataToSend = await transformFormToApiData(changedData, token, item?.id);
      console.log("Final payload::::", dataToSend);

      const res = await updateUser(dataToSend);
      setIsLoading(false);
      if (res?.data?.success) {
        showToast(res?.data?.message, "Success", toastTypes.success);
        navigation.navigate(screenNames.DRAWER_NAVIGATION, {
          screen: screenNames.TEAM,
        });
      }
    } catch (error) {
      console.log("Error in updating team member", error);
    }
  };

  return (
    <AppWrapper color={colors.grayBg} statusBarColor={colors.grayBg}>
      <View style={globalStyles.container}>
        <TabHeader
          notification={false}
          backButton
          title={"Edit Team Member"}
        />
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
              name="avatar"
              label="Profile Picture*"
              rules={{ required: "Profile Picture is required" }}
              error={errors.avatar?.message}
            />
            <FormField
              type="textInput"
              control={control}
              name="name"
              label="Full Name*"
              placeholder="Enter full name"
              rules={{ required: "Full Name is required" }}
              error={errors.name?.message}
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
            {/* <FormField
              type="textInput"
              control={control}
              name="password"
              label="Password*"
              placeholder="Password"
              rules={{ required: "Password is required" }}
              error={errors.password?.message}
              secureTextEntry
            /> */}

            <FormField
              type="phone"
              control={control}
              name="phone"
              label="Phone Number*"
              placeholder="Enter phone"
              rules={{
                required: "Phone number is required",
              }}
              error={errors.phone?.message}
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
              name="bio"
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
            type="dropdown"
            control={control}
            name="role"
            label="Role*"
            placeholder="Enter role"
            rules={{ required: "Role is required" }}
            error={errors.role?.message}
            dropDownData={rolesData}
          />
          <FormField
            type="dropdown"
            control={control}
            name="department"
            label="Department"
            placeholder="Enter department"
            dropDownData={departmentsData}
          />
          <FormField
            type="textInput"
            control={control}
            name="position"
            label="Position Title"
            placeholder="Enter position"
          />
          <FormField
            type="dropdown"
            dropDownData={experienceLevelsData}
            control={control}
            name="experienceLevel"
            label="Experience Level*"
            placeholder="Select level"
            rules={{ required: "Experience Level is required" }}
            error={errors.experienceLevel?.message}
            height={hp(26)}
          />
          <FormField
            type="textInput"
            control={control}
            name="experience"
            label="Years of Experience"
            placeholder="Enter years"
          />
          <FormField
            type="dropdown"
            control={control}
            name="reportManager"
            label="Reporting Manager"
            placeholder="Select manager"
            dropDownData={managersData}
            height={calcualtedLength}
          />

          <FormField
            type="dropdown"
            control={control}
            name="techStack"
            label="Tech Stack & Skills"
            placeholder="Select Tech Stack"
            multiple={true}
            dropDownData={techStacksData}
            height={hp(56)}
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
            {techStack?.map((skill, idx) => (
              <View
                key={skill._id ?? idx}
                style={[globalStyles.flexRowGap, styles.skillTag]}
              >
                <AppText variant={Variant.caption}>{skill.name}</AppText>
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
              text="Save Changes"
              style={styles.button}
              isLoading={isLoading}
              disabled={isLoading}
            />
          </View>
        </Scrollable>
      </View>
    </AppWrapper>
  );
};

export default EditTeamMember;
