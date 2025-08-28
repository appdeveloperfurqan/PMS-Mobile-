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

interface FormValues {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

type RootStackParamList = {
  ProjectDetailScreen: { id: string };
};

const ChangePassword: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    console.log("Password Change Submitted:", data);
    navigation.navigate("ProjectDetailScreen", { id: "123" });
  };

  return (
    <AppWrapper color={colors.grayBg} statusBarColor={colors.grayBg}>
      <View style={globalStyles.container}>
        <TabHeader notification={false} backButton title="Change Password" />
        <Scrollable hasInput>
          <FormField
            type="textInput"
            control={control}
            name="currentPassword"
            placeholder="Enter Your Current Password"
            label="Current Password"
            rules={{ required: "Current Password is required" }}
            error={errors.currentPassword?.message}
          />
          <FormField
            type="textInput"
            control={control}
            name="newPassword"
            label="New Password"
            placeholder="Enter Your New Password"
            rules={{ required: "New Password is required" }}
            error={errors.newPassword?.message}
          />
          <FormField
            type="textInput"
            control={control}
            name="confirmPassword"
            placeholder="Confirm Your New Password"
            label="Confirm Password"
            rules={{ required: "Confirm Password is required" }}
            error={errors.confirmPassword?.message}
          />
          <View style={styles.footer}>
            <AppButton
              onPress={handleSubmit(onSubmit)}
              text="Update Password"
              style={styles.button}
            />
          </View>
        </Scrollable>
      </View>
    </AppWrapper>
  );
};

export default ChangePassword;
