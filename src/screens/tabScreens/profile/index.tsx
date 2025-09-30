import React, { useState } from "react";
import { View, FlatList } from "react-native";
import AppWrapper from "@/core/AppWrapper";
import globalStyles from "@/styles/globalStyles";
import AppSearch from "@/components/AppSearch";
import TabHeader from "@/components/TabHeader";

const Profile = () => {
  const [search, setSearch] = useState("");

  const handlePressProject = (project: any) => {
    console.log(`Pressed Project: ${project.id} - ${project.title}`);
    // navigation.navigate("ProjectDetailScreen", { item: project });
  };

  return (
    <AppWrapper>
      <View style={globalStyles.container}>
        {/* Header */}
        <TabHeader
          title="Tasks"
          onNotificationPress={() => console.log("Notification Pressed")}
        />

        {/* Search */}
        <AppSearch search={search} setSearch={setSearch} />

      
       
      </View>
    </AppWrapper>
  );
};

export default Profile;
