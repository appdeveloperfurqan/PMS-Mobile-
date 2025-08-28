import React, { useState } from "react";
import { View } from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { useForm, SubmitHandler } from "react-hook-form";

import { colors } from "@/theme";
import globalStyles from "@/styles/globalStyles";
import { styles } from "./styles";
import AppWrapper from "@/core/AppWrapper";
import { AppButton, AppText, Scrollable } from "@/core";
import { Variant } from "@/core/AppText";
import TabHeader from "@/components/TabHeader";
import ToggleSwitch from "toggle-switch-react-native";

type RootStackParamList = {
  ProjectDetailScreen: { id: string };
};

interface NotificationItem {
  id: number;
  title: string;
  value: boolean;
}

interface NotificationSettingsData {
  push: NotificationItem[];
  email: NotificationItem[];
  sms: NotificationItem[];
}

const NotificationSettings: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  const { handleSubmit } = useForm();

  const [notificationData, setNotificationData] = useState<NotificationSettingsData>({
    push: [
      { id: 1, title: "Push Notifications", value: false },
      { id: 2, title: "Messages", value: true },
      { id: 3, title: "Reminders", value: true },
    ],
    email: [
      { id: 4, title: "Weekly Summary", value: false },
      { id: 5, title: "Important Updates", value: true },
      { id: 6, title: "Marketing Emails", value: true },
    ],
    sms: [
      { id: 7, title: "Security Alerts", value: false },
      { id: 8, title: "Emergency Notifications", value: true },
    ],
  });

  const handleToggle = (category: keyof NotificationSettingsData, id: number, isOn: boolean) => {
    setNotificationData((prev) => ({
      ...prev,
      [category]: prev[category].map((item) =>
        item.id === id ? { ...item, value: isOn } : item
      ),
    }));
    console.log(`${category} notification ${id} is now ${isOn ? "ON" : "OFF"}`);
  };

  const onSubmit: SubmitHandler<any> = () => {
    console.log("Saved Notification Settings:", notificationData);
    navigation.navigate("ProjectDetailScreen", { id: "123" });
  };

  const renderNotificationSection = (
    title: string,
    category: keyof NotificationSettingsData,
    items: NotificationItem[]
  ) => (
    <>
      <AppText variant={Variant.regularFontSemiBold}>{title}</AppText>
      <View style={styles.notificationList}>
        {items.map((item) => (
          <View key={item.id} style={styles.notificationItem}>
            <AppText color={colors.textGray} variant={Variant.body}>
              {item.title}
            </AppText>
            <ToggleSwitch
              isOn={item.value}
              onColor={colors.primary}
              offColor={colors.borderGray}
              size="medium"
              onToggle={(isOn) => handleToggle(category, item.id, isOn)}
            />
          </View>
        ))}
      </View>
    </>
  );

  return (
    <AppWrapper color={colors.grayBg} statusBarColor={colors.grayBg}>
      <View style={globalStyles.container}>
        <TabHeader notification={false} backButton title="Notifications" />
        <Scrollable hasInput>
          {renderNotificationSection("Push Notifications", "push", notificationData.push)}
          {renderNotificationSection("Email Notifications", "email", notificationData.email)}
          {renderNotificationSection("SMS Notifications", "sms", notificationData.sms)}

          <View style={styles.footer}>
            <AppButton
              onPress={handleSubmit(onSubmit)}
              text="Save"
              style={styles.button}
            />
          </View>
        </Scrollable>
      </View>
    </AppWrapper>
  );
};

export default NotificationSettings;
