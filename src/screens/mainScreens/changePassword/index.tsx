import React, { useState } from "react";
import { View } from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { useForm, SubmitHandler } from "react-hook-form";

import { colors, hp } from "@/theme";
import globalStyles from "@/styles/globalStyles";
import { styles } from "./styles";
import { screenNames } from "@/navigation/screenNames";

import AppWrapper from "@/core/AppWrapper";
import { AppButton, AppText, FormField, Scrollable } from "@/core";
import TabHeader from "@/components/TabHeader";
import { useChangePasswordMutation } from "@/services/apis/authApi";
import { showToast, toastTypes } from "@/utilities/toastConfig";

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
  const [changePassword, { isLoading }] = useChangePasswordMutation()
  const [apiError, setApiError] = useState<object | any>(null)

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    // console.log("Password Change Submitted:", data);
    setApiError(null)
    try {
      const payload = {
        currentPassword: data?.currentPassword,
        newPassword: data?.newPassword
      }
      const response = await changePassword(payload).unwrap()
      console.log('response', response?.data)
      showToast(response?.message, 'Success', toastTypes.success)
      navigation.goBack()
    } catch (err) {
      const message = err?.data?.message || 'Unable to change password! Please try again later'
      console.log('err', err)
      setApiError(err)
      showToast(message, 'Error', toastTypes.error)
    }
    // navigation.navigate("ProjectDetailScreen", { id: "123" });
  };

  return (
    <AppWrapper color={colors.grayBg} statusBarColor={colors.grayBg}>
      <View style={globalStyles.container}>
        <TabHeader notification={false} backButton title="Change Password" />
        <Scrollable contentContainerStyle={{ marginTop: hp(2) }} hasInput>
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
          {apiError && <AppText style={globalStyles.errorText}>{apiError?.data?.error}</AppText>}
          <View style={styles.footer}>
            <AppButton
              onPress={handleSubmit(onSubmit)}
              text="Update Password"
              style={styles.button}
              isLoading={isLoading}
            />
          </View>
        </Scrollable>
      </View>
    </AppWrapper>
  );
};

export default ChangePassword;
