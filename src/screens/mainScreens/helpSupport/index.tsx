import React from "react";
import { View } from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { useForm, SubmitHandler } from "react-hook-form";

import { colors } from "@/theme";
import globalStyles from "@/styles/globalStyles";
import { styles } from "./styles";

import AppWrapper from "@/core/AppWrapper";
import { AppButton, AppText, FormField, Scrollable } from "@/core";
import { Variant } from "@/core/AppText";
import TabHeader from "@/components/TabHeader";

interface FormValues {
  email: string;
  description: string;
}

type RootStackParamList = {
  ProjectDetailScreen: { id: string };
};

const HelpSupport: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      email: "",
      description: "",
    },
  });

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    console.log("Form Submitted:", data);
    navigation.navigate("ProjectDetailScreen", { id: "123" });
  };

  return (
    <AppWrapper color={colors.grayBg} statusBarColor={colors.grayBg}>
      <View style={globalStyles.container}>
        <TabHeader notification={false} backButton title="Help & Support" />

        <Scrollable hasInput>
          <AppText variant={Variant.regularFontSemiBold}>
            Contact Support
          </AppText>
          <AppText color={colors.textGray} variant={Variant.body}>
            Please provide details below and we’ll get back to you.
          </AppText>

          <View style={styles.form}>
            <FormField
              type="textInput"
              control={control}
              name="email"
              label="Email*"
              placeholder="Enter email"
              rules={{ required: "Email is required" }}
              error={errors.email?.message}
            />

            <FormField
              type="textInput"
              control={control}
              name="description"
              label="Description*"
              placeholder="Enter description"
              rules={{ required: "Description is required" }}
              error={errors.description?.message}
              multiline
            />
          </View>

          <View style={styles.footer}>
            <AppButton
              onPress={handleSubmit(onSubmit)}
              text="Submit Request"
              style={styles.button}
            />
          </View>
        </Scrollable>
      </View>
    </AppWrapper>
  );
};

export default HelpSupport;
