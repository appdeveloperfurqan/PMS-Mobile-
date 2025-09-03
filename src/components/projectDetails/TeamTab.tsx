import React from "react";
import { FlatList, StyleSheet, View, Image } from "react-native";
import { AppText, Pressable, Scrollable } from "@/core";
import { colors, wp, hp } from "@/theme";
import { Variant } from "@/core/AppText";
import images from "@/assets/images";
import { image1, image4 } from "@/utilities/dummyData";
import globalStyles from "@/styles/globalStyles";
import TagCard from "./TagCard";

const teamsData = [
  {
    name: "Furqan Hameed",
    photo: image4,
    designation: "Mobile App Developer",
    time: "full-day",
    days: 60,

  },
  {
    name: "Jane Smith",
    photo: image1,
    designation: "Frontend Lead",
    time: "full-day",
    days: 60,
    tag: true
  },
  {
    name: "Michael Johnson",
    photo: image1,
    designation: "Project Manager",
    time: "full-day",
    days: 60,
  },
];

const TeamTab = ({
  project,
  onPress,
}: {
  project: any;
  onPress: (p: any) => void;
}) => {
  const renderItem = ({ item }: any) => (
    <Pressable onPress={() => onPress?.(item)}>
      <View style={styles.item}>
        <View style={styles.row}>
          <Image
            source={item?.userId?.avatar ? { uri: item.userId?.avatar } : images.profilePlaceholder}
            style={styles.image}
          />
          <View style={styles.textContainer}>
            <View style={globalStyles.flexRowGap}>
              <AppText color={colors.black} variant={Variant.body}>
                {item?.userId?.name}
              </AppText>
              {item?.tag &&
                <TagCard label="Lead" bgColor={colors.lightBlue} textColor={colors.blue} />
              }
            </View>
            <AppText variant={Variant.caption} color={colors.textGray}>
              {item?.userId?.role}
            </AppText>
          </View>
          <View style={styles.timeContainer}>
            <AppText variant={Variant.smallCaption}>{item?.allocation}</AppText>
            <AppText color={colors.textGray} variant={Variant.smallCaption}>
              {item?.duration || 60} days
            </AppText>
          </View>
        </View>
      </View>
    </Pressable>
  );
  console.log("teamsData", project)
  return (
    <Scrollable containerStyle={styles.container}>
      {/* Title */}
      <AppText variant={Variant.regularFontSemiBold}>
        {project?.title || "Team Assignments"}
      </AppText>
      <AppText color={colors.textGray} variant={Variant.body}>
        Team members assigned to this project with their roles and time
        allocation
      </AppText>

      <FlatList
        data={project?.assignedTeam || []}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${item.name}-${index}`}
        contentContainerStyle={{ gap: hp(1), marginTop: hp(2) }}
        showsVerticalScrollIndicator={false}
      />
    </Scrollable>
  );
};

export default TeamTab;

const styles = StyleSheet.create({
  container: {
    paddingVertical: hp(2),
  },
  item: {
    padding: hp(1.5),
    borderRadius: wp(4),
    borderWidth: 1,
    borderColor: colors.borderGray2,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  image: {
    width: hp(5),
    height: hp(5),
    borderRadius: hp(2.5),
  },
  textContainer: {
    paddingHorizontal: wp(2),
    flex: 1,
    gap: hp(0.5),
  },
  timeContainer: {
    justifyContent: "space-between",
    height: hp(4),
  },
});
