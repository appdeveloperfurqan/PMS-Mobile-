import React, { useState } from "react";
import { View, TouchableOpacity } from "react-native";
import { useNavigation, NavigationProp, useRoute } from "@react-navigation/native";
import { useForm, SubmitHandler } from "react-hook-form";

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
import { departmentsData, experienceLevelsData, rolesData, techStacksData } from "@/utilities/dummyData";
import { useCreateUserMutation, useGetAllManagersQuery } from "@/services/apis/userSlice";
import { generatePresignedPutUrl, uploadFileToS3WithPut } from "@/utilities/helperFunctions";
import { useSelector } from "react-redux";
import moment from "moment";
import { showToast, toastTypes } from "@/utilities/toastConfig";

export interface TeamFormValues {
  avatar: { path: string; filename?: string; mime?: string; size?: number } | null;
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
  joinDate: string;
  bio: string;
  role: any;
  department: any;
  position: string;
  experienceLevel: any;
  experience: string;
  reportManager: any;
  techStack: { _id: any; name: string; value: string; }[];
  status: string;
  isActive: boolean;
}

type RootStackParamList = {
  AddProject: undefined;
  ProjectDetailScreen: { id: string };
};

const AddTeamMember: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const params = useRoute<any>()?.params;
  const item = params?.item

  const tecStacks = item?.techStack?.map((item: any, i: number) => {
    return {
      _id: i,
      name: item,
      value: item,
    };
  });
  const [customSkill, setCustomSkill] = useState("");
  const { data, isLoading } = useGetAllManagersQuery();
  const token = useSelector((state: any) => state.auth.token)
  const managersData = data?.data?.map((item: any) => ({
    _id: item?.id,
    name: item?.name,
    value: item?.name,
  }));
  const reportManager = managersData?.find((manager: any) => manager?._id === item?.reportManager);
  const role = rolesData?.find((role: any) => role?.value === item?.role);
  const depart = departmentsData?.find((dep: any) => dep?.value === item?.department);
  const experienceLevel = experienceLevelsData?.find((exp: any) => exp?.value === item?.experienceLevel);
  const calcualtedLength = managersData?.length
    ? managersData?.length * hp(2) + hp(20)
    : hp(22);

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<TeamFormValues>({
    defaultValues: {
      avatar: item?.avatar ? { path: item?.avatar } : null,
      name: item?.name ?? "",
      email: item?.email ?? "",
      password: "",
      phone: item?.phone ?? "",
      joinDate: item?.joinDate ?? "",
      bio: item?.bio ?? "",
      role: role ?? "",
      department: depart ?? "",
      position: item?.position ?? "",
      experienceLevel: experienceLevel ?? "",
      experience: item?.experience ?? "",
      reportManager: reportManager ?? "",
      techStack: tecStacks ?? [],
      status: "Active",
      isActive: true,
    },
  });

  const techStack = watch("techStack");
  const [createUser, { isLoading: createUserLoading }] = useCreateUserMutation();

  const handleAddSkill = () => {
    if (customSkill.trim() && !techStack.some(item => item.value === customSkill.trim())) {
      const newSkill = {
        _id: Date.now(), // unique id for custom skill
        name: customSkill.trim(),
        value: customSkill.trim(),
      };
      setValue("techStack", [...techStack, newSkill]);
      setCustomSkill("");
    }
  };

  const handleRemoveSkill = (skillToRemove: any) => {
    setValue(
      "techStack",
      techStack.filter((skill) => skill.value !== skillToRemove.value)
    );
  };

  const onSubmit: SubmitHandler<TeamFormValues> = async (data) => {
    try {
      console.log("Form Submitted:", data);
      // return
      let avatarUrl = data.avatar?.path || null;
      if (data.avatar && data.avatar.filename) {
        const imageData = {
          fileName: data.avatar.filename,
          fileType: data.avatar.mime,
          fileSize: data.avatar.size,
        }

        const { uploadUrl, fileUrl }: any = await generatePresignedPutUrl(imageData, token);
        await uploadFileToS3WithPut(uploadUrl, data.avatar.path)
        avatarUrl = fileUrl;
      }

      const dataToSend = {
        ...data,
        avatar: avatarUrl,
        techStack: data?.techStack?.map((item: any) => item?.name),
        role: data?.role?.value,
        reportManager: data?.reportManager?._id,
        experienceLevel: data?.experienceLevel?.value,
        department: data?.department?.value,
        joinDate: moment(data?.joinDate).format("YYYY-MM-DD"),
      }

      const res = await createUser(dataToSend);
      if (res?.data?.success) {
        showToast(res?.data?.message, 'Success', toastTypes.success)
        navigation.goBack()
      }
      console.log("res::::::::", res)
    } catch (error) {
      console.log("error in adding team member", error)
    }

  };

  return (
    <AppWrapper>
      <View style={globalStyles.container}>
        <TabHeader notification={false} backButton title={params?.edit ? "Edit Team Member" : "Add Team Member"} />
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
            <FormField
              type="textInput"
              control={control}
              name="password"
              label="Password*"
              placeholder="Password"
              rules={{ required: "Password is required" }}
              error={errors.password?.message}
              secureTextEntry
            />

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
              text={params?.edit ? "Update Team Member" : "Add Team Member"}
              style={styles.button}
              isLoading={createUserLoading}
              disabled={createUserLoading}
            />
          </View>
        </Scrollable>
      </View>
    </AppWrapper>
  );
};

export default AddTeamMember;
