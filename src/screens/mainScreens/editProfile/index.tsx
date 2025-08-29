import React from "react";
import { View } from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { useForm, SubmitHandler } from "react-hook-form";

import { colors } from "@/theme";
import globalStyles from "@/styles/globalStyles";
import { styles } from "./styles";
import { screenNames } from "@/navigation/screenNames";

import AppWrapper from "@/core/AppWrapper";
import { AppButton, FormField, Scrollable } from "@/core";
import TabHeader from "@/components/TabHeader";
import { useSelector } from "react-redux";

interface FormValues {
  profileImage: { path: string } | null;
  fullName: string;
  email: string;
  phoneNumber: string;
  location: string;
  bio: string;
}

type RootStackParamList = {
  ProjectDetailScreen: { id: string };
};

const EditProfile: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const userInfo = useSelector((state: any) => state.auth.userInfo);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      profileImage: userInfo?.profilePicture ? { path: userInfo?.profilePicture } : null,
      fullName: userInfo?.name,
      email: userInfo?.email,
      phoneNumber: userInfo?.phone,
      location: userInfo?.location,
      bio: userInfo?.bio,
    },
  });

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    console.log("Profile Updated:", data);
    navigation.navigate("ProjectDetailScreen", { id: "123" });
  };

  return (
    <AppWrapper color={colors.grayBg} statusBarColor={colors.grayBg}>
      <View style={globalStyles.container}>
        <TabHeader notification={false} backButton title="Edit Profile" />
        <Scrollable hasInput>
          <View style={styles.form}>
            <View style={{ alignItems: "center" }}>
              <FormField
                type="profileImage"
                control={control}
                name="profileImage"
                label="Profile Picture*"
                rules={{ required: "Profile Picture is required" }}
                error={errors.profileImage?.message}
              />
            </View>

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
              type="textInput"
              control={control}
              name="location"
              label="Location"
              placeholder="Enter location"
            />

            <FormField
              type="textInput"
              control={control}
              name="bio"
              label="Bio"
              placeholder="Enter bio"
              multiline
            />
          </View>

          <View style={styles.footer}>
            <AppButton
              onPress={handleSubmit(onSubmit)}
              text="Update Profile"
              style={styles.button}
            />
          </View>
        </Scrollable>
      </View>
    </AppWrapper>
  );
};

export default EditProfile;
