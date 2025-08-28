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

const NotificationSettings: React.FC = () => {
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

  const notificationData = [
    { id: 1, title: "General Notifications", value: false },
    { id: 2, title: "Partner Notifications", value: true },
    { id: 3, title: "Campaign Notifications", value: true },
    { id: 4, title: "Payouts Notifications", value: false },
    { id: 5, title: "Messages Notifications", value: false },
  ]

  return (
    <AppWrapper color={colors.grayBg} statusBarColor={colors.grayBg}>
      <View style={globalStyles.container}>
        <TabHeader notification={false} backButton title="Notifications" />
        <Scrollable hasInput>
          <AppText variant={Variant.regularFontSemiBold}>
            Push Notifications
          </AppText>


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

export default NotificationSettings;
