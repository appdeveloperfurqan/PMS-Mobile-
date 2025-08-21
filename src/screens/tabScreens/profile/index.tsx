import React, { useState } from "react";
import { View, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { colors } from "@/theme";
import { mockProjects } from "@/utilities/dummyData";
import AppWrapper from "@/core/AppWrapper";
import globalStyles from "@/styles/globalStyles";
import AppSearch from "@/components/AppSearch";
import TabHeader from "@/components/TabHeader";
import ProjectCard from "@/components/ProjectCard";

const Profile = () => {
  const navigation = useNavigation<any>();
  const [search, setSearch] = useState("");

  const handlePressProject = (project: any) => {
    console.log(`Pressed Project: ${project.id} - ${project.title}`);
    // navigation.navigate("ProjectDetailScreen", { item: project });
  };

  return (
    <AppWrapper color={colors.grayBg} statusBarColor={colors.grayBg}>
      <View style={globalStyles.container}>
        {/* Header */}
        <TabHeader
          title="Tasks"
          onNotificationPress={() => console.log("Notification Pressed")}
        />

        {/* Search */}
        <AppSearch search={search} setSearch={setSearch} filter />

      
       
      </View>
    </AppWrapper>
  );
};

export default Profile;
