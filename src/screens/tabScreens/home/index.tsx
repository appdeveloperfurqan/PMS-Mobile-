import React, { useState } from "react";
import { View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { colors, hp, wp } from "@/theme";
import AppWrapper from "@/core/AppWrapper";
import globalStyles from "@/styles/globalStyles";
import TabHeader from "@/components/TabHeader";
import { useSelector } from "react-redux";

const FILTERS = ["Frontend", "Backend", "Planning", "Design"];

const Projects = () => {
  const navigation = useNavigation<any>();
  const userInfo = useSelector((state: any) => state.auth.userInfo);


  return (
    <AppWrapper color={colors.grayBg} statusBarColor={colors.grayBg}>
      <View style={globalStyles.container}>
        {/* Header */}
        <TabHeader
          title={userInfo?.name}
          home
          onNotificationPress={() => console.log("Notification Pressed")}
          image={userInfo?.image}
        />

      </View>
    </AppWrapper>
  );
};

export default Projects;


