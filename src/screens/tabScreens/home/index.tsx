import React, { useState } from "react";
import { View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { colors, hp, wp } from "@/theme";
import AppWrapper from "@/core/AppWrapper";
import globalStyles from "@/styles/globalStyles";
import TabHeader from "@/components/TabHeader";

const FILTERS = ["Frontend", "Backend", "Planning", "Design"];

const Projects = () => {
  const navigation = useNavigation<any>();

  return (
    <AppWrapper color={colors.grayBg} statusBarColor={colors.grayBg}>
      <View style={globalStyles.container}>
        {/* Header */}
        <TabHeader
          title="Hello Furqan"
          home
          onNotificationPress={() => console.log("Notification Pressed")}
        />

      </View>
    </AppWrapper>
  );
};

export default Projects;


